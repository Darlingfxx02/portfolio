#!/usr/bin/env node
// Reconstructs an ESTIMATE for the stretch of usage history lost to a disk
// failure, for the contribution-heatmap widget. This is NOT measured usage —
// it is a transparent, clearly-labelled reconstruction.
//
//   node scripts/backfill-estimated.mjs                        # fill the grid's missing days
//   node scripts/backfill-estimated.mjs 2026-10-04 2026-10-31  # fill a known gap
//
// HONESTY CONTRACT — read before touching this file:
//   • The output goes to public/usage-estimated.json, a SEPARATE file. It is
//     never written into public/usage.json (the real cumulative store), so the
//     aggregate script's MAX-merge can never absorb fabricated numbers into the
//     real record. Real telemetry and reconstruction stay physically apart.
//   • The widget hatches these cells and labels their tooltip as an estimate.
//   • Values are BOOTSTRAPPED from the surviving real days (sampled + jittered),
//     so the estimate mirrors the real distribution's shape and range instead of
//     a flat mid-range wall — but it is still a guess, presented as a guess.
//
// A dated run samples the four weeks on either side of the gap. Existing
// estimates stay stable on later runs, and measured days always take priority.

import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const REAL_FILE = fileURLToPath(new URL('../public/usage.json', import.meta.url))
const OUT_FILE = fileURLToPath(new URL('../public/usage-estimated.json', import.meta.url))

// GitHub-grid geometry mirrored from the widget so estimated cells line up with
// the columns the widget will actually render.
const WEEKS = 53
const SEED = 0x9e3779b9 // fixed → the committed file is deterministic across runs

/** Seeded PRNG (mulberry32) — reproducible, no Math.random so reruns are stable. */
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const key = (d) => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
const addDays = (base, n) =>
  new Date(base.getFullYear(), base.getMonth(), base.getDate() + n)
const weekdayMon = (d) => (d.getDay() + 6) % 7 // Mon=0 … Sun=6

function readRange(args, today) {
  if (!args.length) return null
  const dates = args.map((arg) => new Date(`${arg}T00:00:00`))
  if (dates.length !== 2 || dates.some((date, index) =>
    Number.isNaN(date.getTime()) || key(date) !== args[index],
  ) ||
      dates[0] > dates[1] || dates[1] > today) {
    throw new Error('Expected two past or current dates: YYYY-MM-DD YYYY-MM-DD')
  }
  return dates
}

function main() {
  if (!existsSync(REAL_FILE)) {
    console.error('no public/usage.json to sample from — run `pnpm usage` first')
    process.exit(1)
  }
  const real = JSON.parse(readFileSync(REAL_FILE, 'utf8'))
  const realDays = real?.days && typeof real.days === 'object' ? real.days : {}
  // Keep the same calendar as the widget and retain earlier estimates by date.
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const range = readRange(process.argv.slice(2), today)
  const existing = existsSync(OUT_FILE) ? JSON.parse(readFileSync(OUT_FILE, 'utf8')) : null
  const measured = Object.entries(realDays).filter(([, value]) => value > 0)
  let samples = measured
  if (range) {
    const sampleStart = key(addDays(range[0], -28))
    const sampleEnd = key(addDays(range[1], 28))
    const nearby = measured.filter(([day]) => day >= sampleStart && day <= sampleEnd)
    if (nearby.length >= 3) samples = nearby
  }
  const realVals = samples
    .map(([, value]) => Number(value))
    .sort((a, b) => a - b)

  if (realVals.length < 3) {
    console.error('too few surviving days to build a credible estimate')
    process.exit(1)
  }

  const lo = realVals[0]
  const hi = realVals[realVals.length - 1]
  // Estimates dip below the real min on the low-usage early days, so floor at a
  // small positive instead of the real min; still capped at the real max.
  const clampEst = (v) => Math.min(hi, Math.max(20000, Math.round(v)))

  // Grid window: same 53-week span the widget draws, ending on today.
  const thisMonday = addDays(today, -weekdayMon(today))
  const [start, end] = range ?? [addDays(thisMonday, -(WEEKS - 1) * 7), today]
  const startMs = start.getTime()
  const spanMs = Math.max(1, today.getTime() - startMs)

  // Adoption trend: usage grows over time (more AI, more and more), so the
  // reconstruction ramps from a fraction of today's level at the far-left up to
  // full recent level near the present — exponential, i.e. accelerating.
  const G_LO = 0.28 // oldest-day multiplier
  const G_HI = 1.0 // present-day multiplier

  const rand = mulberry32(SEED)
  const days = { ...existing?.days }
  let filled = 0

  for (let d = new Date(start); d <= end; d = addDays(d, 1)) {
    const k = key(d)
    if (Object.hasOwn(realDays, k) || Object.hasOwn(days, k)) continue

    const wd = d.getDay() // 0=Sun … 6=Sat
    const weekend = wd === 0 || wd === 6
    // Near-daily worker: almost nothing skipped — only a rare important day off.
    const activeP = weekend ? 0.95 : 0.985
    if (!range && rand() >= activeP) continue

    const t = (d.getTime() - startMs) / spanMs // 0 (oldest) … 1 (today)
    const growth = range ? 1 : G_LO * Math.pow(G_HI / G_LO, t)
    // Bootstrap: sample a surviving day, apply the trend, add ±35% noise.
    const base = realVals[Math.floor(rand() * realVals.length)]
    const jitter = 0.65 + rand() * 0.7
    const value = base * jitter * growth * (weekend ? 0.9 : 1)
    days[k] = clampEst(range ? Math.round(value / 1000) * 1000 : value)
    filled++
  }

  if (!filled) {
    console.log('No missing days to reconstruct.')
    return
  }

  const total = Object.values(days).reduce((a, b) => a + b, 0)
  const basis = {
    sampledFromDays: realVals.length,
    window: { from: key(start), to: key(end) },
    valueRange: { min: lo, max: hi },
    trend: range ? 'sampled from nearby measured days' : 'increasing (accelerating adoption)',
  }
  const est = {
    generatedAt: new Date().toISOString(),
    kind: 'estimated',
    note: 'Estimated usage reconstructed from measured days around gaps in the usage history.',
    basis: existing?.basis ?? basis,
    additions: existing ? [...(existing.additions ?? []), basis] : [],
    estimatedDays: Object.keys(days).length,
    total,
    days,
  }

  writeFileSync(OUT_FILE, JSON.stringify(est, null, 2) + '\n')
  console.log(`estimated → ${OUT_FILE}`)
  console.log(
    `  ${filled} days added · window ${key(start)} … ${key(end)}\n` +
      `  sampled from ${realVals.length} measured days`,
  )
}

main()
