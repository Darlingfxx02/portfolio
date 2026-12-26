import type { GlassScene } from '../../../vendor/moerat/scene/scene'

/** Development only. Count page callbacks and worker frames that actually
 * redrew at least one surface. Neither measures the display's scanout. */
export function attachGlassMeter(scene: GlassScene | null) {
  const badge = document.createElement('div')
  badge.dataset.glassMeter = ''
  badge.setAttribute('aria-hidden', 'true')
  badge.style.cssText = `
    position:fixed; z-index:2147483647; pointer-events:none; user-select:none;
    top:calc(env(safe-area-inset-top, 0px) + 71px); left:50%; transform:translateX(-50%);
    color:white; background:#141416ed; padding:5px 9px; border-radius:9px;
    font:12px/16px ui-monospace,monospace; white-space:nowrap;
  `
  // Keep the meter outside the glass capture root.
  document.body.append(badge)
  let pageFrames = 0
  let draws = 0
  let start = performance.now()
  let request = 0
  const stop = scene?.telemetry.subscribeFrames((_, surfaces) => {
    if (surfaces.length) draws++
  })
  const reset = () => {
    start = performance.now()
    pageFrames = draws = 0
  }
  const tick = (now: number) => {
    pageFrames++
    const elapsed = now - start
    if (elapsed >= 1000) {
      const hz = (count: number) => Math.round(count * 1000 / elapsed)
      const glass = scene ? hz(draws) : 'SVG'
      badge.textContent = document.documentElement.lang === 'ru'
        ? `Страница ${hz(pageFrames)} · Стекло ${glass} /с`
        : `Page ${hz(pageFrames)} · Glass ${glass} /s`
      pageFrames = draws = 0
      start = now
    }
    request = requestAnimationFrame(tick)
  }
  document.addEventListener('visibilitychange', reset)
  request = requestAnimationFrame(tick)
  return () => {
    cancelAnimationFrame(request)
    document.removeEventListener('visibilitychange', reset)
    stop?.()
    badge.remove()
  }
}
