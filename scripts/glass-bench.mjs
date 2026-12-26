// Standalone Chromium benchmark. Pass a built site directory and a JSON output path.
// Only node built-ins. Launch an isolated, temporary browser profile on each OS.
import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat, readFile, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { join, resolve, extname, sep } from 'node:path'
import { tmpdir, platform, release, cpus } from 'node:os'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'

const [directory, output, exe = process.env.BROWSER_PATH, mode = 'full', ratio = '1'] = process.argv.slice(2)
if (!directory || !output || !exe)
  throw Error(
    'node glass-bench.mjs SITE OUT.json BROWSER [probe|short|full|mobile|optics|visual|parity|motion] [DPR]',
  )
if (
  !['probe', 'short', 'full', 'mobile', 'optics', 'visual', 'parity', 'motion'].includes(mode) ||
  !(+ratio > 0 && +ratio <= 4)
)
  throw Error('Invalid run mode or DPR')
const root = resolve(directory)
await stat(exe)
await stat(join(root, 'index.html'))
const mime = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  json: 'application/json',
  svg: 'image/svg+xml',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  avif: 'image/avif',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  webm: 'video/webm',
  woff2: 'font/woff2',
  glb: 'model/gltf-binary',
  wasm: 'application/wasm',
}
const missing = new Set()
const server = createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost/').pathname)
    if (path === '/') path = '/index.html'
    if (path === '/api/usage') path = '/usage.json'
    const file = resolve(root, '.' + path)
    if (!file.startsWith(root + sep)) throw Error('path')
    const { size } = await stat(file)
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '')
    const start = range ? Number(range[1]) : 0
    const end = range?.[2] ? Math.min(size - 1, Number(range[2])) : size - 1
    if (end < start) return res.writeHead(416).end()
    res.writeHead(range ? 206 : 200, {
      'Content-Type': mime[extname(file).slice(1)] || 'application/octet-stream',
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public,max-age=3600',
      ...(range ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + size } : {}),
    })
    const stream = createReadStream(file, { start, end })
    res.on('close', () => stream.destroy())
    stream.on('error', () => res.destroy()).pipe(res)
  } catch {
    missing.add(req.url)
    res.writeHead(404).end()
  }
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const origin = 'http://127.0.0.1:' + server.address().port
const dir = await mkdtemp(join(tmpdir(), 'glass-profile-'))
const args = [
  '--no-first-run',
  '--no-default-browser-check',
  '--no-startup-window',
  '--mute-audio',
  '--remote-debugging-port=0',
  '--user-data-dir=' + dir,
  '--window-size=1440,900',
]
if (!process.env.WINDOWED) args.push('--headless=new', '--enable-gpu')
const windowedMac = platform() === 'darwin' && process.env.WINDOWED
if (process.env.WINDOWED)
  args.push(
    '--disable-backgrounding-occluded-windows',
    '--disable-features=CalculateNativeWinOcclusion',
    '--disable-renderer-backgrounding',
  )
const child = windowedMac
  ? spawn('/usr/bin/open', ['-g', '-n', '-W', exe.split('.app/')[0] + '.app', '--args', ...args], {
      stdio: ['ignore', 'ignore', 'pipe'],
    })
  : spawn(exe, args, { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: !process.env.WINDOWED })
let stderr = ''
child.stderr.on('data', (s) => {
  stderr = (stderr + s).slice(-2000)
})
const stopped = once(child, 'exit')
let sock,
  id = 0,
  sessionId
const waiting = new Map(),
  errors = [],
  trace = []
let endTrace
function call(method, params = {}, sid) {
  return new Promise((ok, fail) => {
    const seq = ++id
    const timer = setTimeout(() => {
      waiting.delete(seq)
      fail(Error('timeout ' + method))
    }, 20000)
    waiting.set(seq, (msg) => {
      clearTimeout(timer)
      if (msg.error) fail(Error(JSON.stringify(msg.error)))
      else ok(msg.result)
    })
    sock.send(JSON.stringify({ id: seq, method, params, sessionId: sid }))
  })
}
const send = (method, params) => call(method, params, sessionId)
async function evaluate(expression) {
  const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (res.exceptionDetails)
    throw Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text)
  return res.result.value
}
async function startTrace(categories) {
  trace.length = 0
  await call('Tracing.start', {
    categories,
    options: 'record-as-much-as-possible',
    transferMode: 'ReportEvents',
  })
}
async function stopTrace() {
  const done = new Promise((resolve) => {
    endTrace = resolve
  })
  await call('Tracing.end')
  await done
}
async function launch() {
  let endpoint
  for (let n = 0; n < 200; n++) {
    if (child.exitCode !== null) break
    try {
      const [port, path] = (await readFile(join(dir, 'DevToolsActivePort'), 'utf8')).trim().split(/\r?\n/)
      if (port && path) {
        endpoint = 'ws://127.0.0.1:' + port + path
        break
      }
    } catch {
      /* browser still starting */
    }
    await delay(100)
  }
  if (!endpoint) throw Error('browser startup failed ' + stderr)
  sock = new WebSocket(endpoint)
  sock.onmessage = ({ data }) => {
    const msg = JSON.parse(data)
    if (msg.id) {
      waiting.get(msg.id)?.(msg)
      waiting.delete(msg.id)
    }
    if (msg.method === 'Runtime.exceptionThrown')
      errors.push(msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text)
    if (msg.method === 'Page.screencastFrame' && mode === 'motion') {
      const { data, metadata, sessionId } = msg.params
      void send('Page.screencastFrameAck', { sessionId })
      trace.push({ data, ts: metadata.timestamp * 1000 })
    }
    if (msg.method === 'Tracing.dataCollected') for (const e of msg.params.value) trace.push(e)
    if (msg.method === 'Tracing.tracingComplete') endTrace()
  }
  await once(sock, 'open')
  const { targetId } = await call('Target.createTarget', { url: 'about:blank' })
  sessionId = (await call('Target.attachToTarget', { targetId, flatten: true })).sessionId
  await send('Runtime.enable')
  await send('Page.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: mode === 'mobile' ? 390 : 1440,
    height: mode === 'mobile' ? 844 : 900,
    deviceScaleFactor: +ratio,
    mobile: mode === 'mobile',
  })
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source:
      "window.glassErrors=[];addEventListener('glass:diagnostic',e=>{if(e.detail.error)window.glassErrors.push(e.detail.error)},true)",
  })
  // Legacy filter diagnostics need the SVG fallback's maps. Force only
  // its feature test here, leaving WebGPU and motion enabled.
  if (['optics', 'visual', 'parity', 'motion'].includes(mode)) {
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: 'HTMLCanvasElement.prototype.transferControlToOffscreen = undefined',
    })
  }
  await send('Page.navigate', { url: origin + '/#home' })
  for (let n = 0; n < 120; n++) {
    await delay(100)
    if (
      await evaluate('!!document.querySelector("#tab-home") && !document.querySelector("#root[aria-busy]")')
    )
      break
  }
  for (let n = 0; n < 150; n++) {
    if (
      await evaluate(
        "document.querySelectorAll('[data-lg-entered]').length>=3 || document.querySelectorAll('.lg-content[style*=filter]').length>=3 && [...document.querySelectorAll('.lg-content')].every(e=>getComputedStyle(e).filter.includes('url('))",
      )
    )
      break
    await delay(100)
  }
  await delay(2200)
  const { gpu } = await call('SystemInfo.getInfo')
  const meta = {
    mode,
    os: platform() + ' ' + release(),
    cpu: cpus()[0].model,
    browser: (await call('Browser.getVersion')).product,
    headless: !process.env.WINDOWED,
    renderer: gpu.auxAttributes.glRenderer,
    features: gpu.featureStatus,
    page: await evaluate(`(async()=>{
      const a=await navigator.gpu?.requestAdapter()
      return {ua:navigator.userAgent,visibility:document.visibilityState,dpr:devicePixelRatio,w:innerWidth,h:innerHeight,
       adapter:a? [a.info.vendor,a.info.architecture,a.info.description,a.info.isFallbackAdapter]:null,
       motion:matchMedia('(prefers-reduced-motion: reduce)').matches,
       worker:document.querySelectorAll('[data-lg-entered]').length,
       scenes:[...document.querySelectorAll('.lg-scene')].map(e=>[e.dataset.glassReady,e.querySelectorAll('feDisplacementMap').length,getComputedStyle(e.querySelector('.lg-content')).filter]),
       mirrors:[...document.querySelectorAll('.lg-content [inert]')].map(e=>e.childElementCount),
       title:document.title}
    })()`),
  }
  console.log(JSON.stringify(meta))
  return meta
}
async function probe() {
  await startTrace('benchmark,cc,viz,blink.user_timing,disabled-by-default-devtools.timeline.frame')
  const frames = await evaluate(`new Promise(resolve=>{
    let times=[]
    function move(t){
      times.push(t)
      scrollTo({top:(t-times[0])*.65,behavior:'instant'})
      if(t-times[0]<1800) requestAnimationFrame(move)
      else resolve(times)
    }
    requestAnimationFrame(move)
  })`)
  await stopTrace()
  console.log('probe fps', ((frames.length - 1) * 1000) / (frames.at(-1) - frames[0]), 'trace', trace.length)
  const counts = {}
  for (const event of trace) counts[event.name] = (counts[event.name] || 0) + 1
  const filtered = Object.fromEntries(
    Object.entries(counts).filter(([name]) =>
      /FramePresented|FrameDisplayed|PipelineReporter|Display::|DrawFrame$|SubmitCompositorFrame$|DroppedFrame|SwapBuffer|FrameSequenceTracker|FrameReporter|FrameTimeline|PresentationFeedback|FrameTiming/.test(
        name,
      ),
    ),
  )
  console.log(filtered)
  const samples = Object.fromEntries(
    Object.keys(filtered).map((n) => [n, trace.filter((e) => e.name === n).slice(0, 4)]),
  )
  return { frames, counts, samples }
}
try {
  const meta = await launch()
  const data =
    mode === 'motion'
      ? await (await import('./glass-visual.mjs')).runMotion({ meta, send, evaluate, output, trace, setOptics })
      : mode === 'visual' || mode === 'parity'
        ? await (await import('./glass-visual.mjs')).runVisual({ meta, send, evaluate, output })
        : mode === 'probe'
          ? await probe()
          : await runBench(meta)
  await writeFile(output, JSON.stringify({ meta, errors, missing: [...missing], ...data }, null, 2))
  console.log('errors', errors.slice(0, 3), 'missing', [...missing].slice(0, 8))
  if (mode !== 'probe') await rm(output + '.partial', { force: true })
  if (errors.length || missing.size) process.exitCode = 1
} finally {
  if (sock?.readyState === 1) await call('Browser.close').catch(() => {})
  sock?.close()
  server.close()
  if (child.exitCode === null) await Promise.race([stopped, delay(2500, undefined, { ref: false })])
  if (child.exitCode === null) child.kill()
  await rm(dir, { recursive: true, force: true, maxRetries: 4 }).catch(() => {})
}

// The actions run inside an isolated test page. No network round trips per frame.
function scenario(name, duration) {
  const scroll = !['menu', 'tabs', 'idle'].includes(name)
  const target = Math.min(
    document.documentElement.scrollHeight - innerHeight,
    name === 'explorations' ? 1650 : name === 'home' ? 2250 : 4200,
  )
  const tabs = ['explorations', 'about', 'home', 'about', 'explorations', 'home']
  const actions = [],
    times = [],
    trigger = document.querySelector('button[aria-haspopup="menu"]')
  let index = 0,
    wasVisible = true,
    opened = false,
    phase = false,
    playing = false
  const frames = []
  const longTasks = new PerformanceObserver((list) => {
    for (const t of list.getEntries()) times.push(+t.duration.toFixed(2))
  })
  longTasks.observe({ type: 'longtask' })
  // The hidden home panel keeps its portrait video mounted on other routes.
  const video = document.querySelector(
    name === 'explorations' ? '#panel-explorations video' : 'video:not([inert] *, [hidden] *)',
  )
  return new Promise((ok, fail) => {
    function update(t) {
      try {
        if (!frames.length) performance.mark('fps-start')
        frames.push(t)
        wasVisible &&= !document.hidden
        const elapsed = t - frames[0]
        if (scroll) {
          const y = (target * (1 - Math.cos((2 * Math.PI * elapsed) / duration))) / 2
          scrollTo({ top: y, behavior: 'instant' })
          if (video && !video.paused && video.readyState >= 2) playing = true
        }
        if (name === 'menu') {
          if (index < 4 && elapsed >= (index * duration) / 4) {
            trigger.click()
            index++
          }
          if (
            !opened &&
            Number(document.querySelector('[role=menu]')?.style.getPropertyValue('--menu-reveal')) > 0.8
          )
            opened = true
        }
        if (name === 'tabs') {
          if (index < tabs.length && elapsed >= (index * duration) / tabs.length) {
            document.getElementById('tab-' + tabs[index++]).click()
          }
          if (!phase && document.querySelector('[data-liquid-phase="travel"]')) phase = true
        }
        if (name === 'tabs' || name === 'menu') {
          const value = name === 'tabs' ? location.hash : trigger.getAttribute('aria-expanded')
          if (actions.at(-1)?.[0] !== value) actions.push([value, Math.round(elapsed)])
        }
        if (elapsed < duration) requestAnimationFrame(update)
        else {
          performance.mark('fps-end')
          longTasks.disconnect()
          ok({
            frames,
            wasVisible,
            opened,
            phase,
            playing,
            actions,
            longTasks: times,
            target: scroll ? target : 0,
          })
        }
      } catch (e) {
        fail(e)
      }
    }
    requestAnimationFrame(update)
  })
}
function stats(stamps) {
  const dt = stamps.slice(1).map((t, i) => +(t - stamps[i]).toFixed(2))
  const sorted = dt.slice().sort((a, b) => a - b)
  const p = (q) => sorted[Math.ceil(q * dt.length) - 1]
  return {
    fps: +((dt.length * 1000) / (stamps.at(-1) - stamps[0])).toFixed(2),
    p50: p(0.5),
    p95: p(0.95),
    p99: p(0.99),
    max: p(1),
    over25: dt.filter((x) => x > 25).length,
    over50: dt.filter((x) => x > 50).length,
    dt,
  }
}
// Change only the material inputs in this disposable benchmark tab.
// The regular application and its saved settings never see these overrides.
function setOptics(variant) {
  // Only the diagnostic single-sample and clear controls change the defaults.
  window.releaseOptics?.()
  if (variant === 'glass') return
  const overrides = new Map()
  for (const element of document.querySelectorAll('[data-glass-optics]')) {
    const original = element.dataset.glassOptics
    const optics = JSON.parse(original)
    if (variant !== 'rgb') optics.dispersion = 0
    if (variant === 'clear') optics.frost = 0
    overrides.set(element, original)
    element.dataset.glassOptics = JSON.stringify(optics)
  }
  window.releaseOptics = () => {
    for (const [element, original] of overrides) element.dataset.glassOptics = original
    delete window.releaseOptics
  }
}
async function runBench(meta) {
  if (
    meta.features.gpu_compositing !== 'enabled' ||
    meta.page.motion ||
    (mode === 'mobile' && meta.page.worker < 3) ||
    (!meta.page.worker && (!meta.page.adapter || meta.page.adapter.at(-1) ||
      meta.page.scenes.length < 3 || meta.page.scenes.some((x) => x[1] === 0)))
  )
    throw Error('GPU, glass or motion unavailable')
  const rows = []
  const inject = (fn) => evaluate('(' + fn.toString() + ')()')
  const sceneState = () =>
    inject(() => {
      const contents = [...document.querySelectorAll('.lg-content')]
      return {
        worker: document.querySelectorAll('[data-lg-entered]').length,
        filters: contents.filter((e) => getComputedStyle(e).filter.includes('url(')).length,
        displacement: document.querySelectorAll('.lg-scene feDisplacementMap').length,
        mirrors: contents.map((e) => e.querySelectorAll('*').length),
        height: document.documentElement.scrollHeight,
        hash: location.hash,
        glassErrors: [...new Set(window.glassErrors)],
      }
    })
  await inject(() => {
    const control = document.createElement('style')
    control.textContent =
      'html[data-test-flat] .lg-scene .lg-content { filter:none !important; visibility:hidden !important; }'
    document.head.append(control)
  })
  // Warm routes, replace any cold video posters, and exercise the menu once.
  async function go(hash) {
    const sel = hash.startsWith('case/')
      ? 'main[data-case="' + hash.slice(5) + '"]'
      : '#panel-' + hash + ':not([hidden])'
    await evaluate('location.hash=' + JSON.stringify(hash))
    for (let i = 0; i < 80; i++) {
      await delay(100)
      if (await evaluate('!!document.querySelector(' + JSON.stringify(sel) + ')')) break
      if (i === 79) throw Error('Missing ' + sel)
    }
    await evaluate('scrollTo({top:0,behavior:"instant"})')
  }
  const routeList = ['home', 'explorations', 'about', 'work', 'case/zinda', 'case/uxart']
  for (const hash of routeList) {
    await go(hash)
    await delay(350)
    await evaluate(
      'scrollTo({top:Math.min(4000,document.documentElement.scrollHeight-innerHeight),behavior:"instant"})',
    )
    await delay(300)
  }
  await go('home')
  await delay(1100)
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await delay(1250)
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await delay(1000)
  const selected =
    mode === 'optics'
      ? ['menu', 'tabs']
      : mode === 'short' || mode === 'mobile'
        ? ['home', 'menu', 'tabs', 'explorations']
        : ['home', 'menu', 'tabs', 'explorations', 'about', 'work', 'case/zinda', 'case/uxart']
  const rounds = mode === 'short' ? 1 : mode === 'mobile' ? 2 : 3
  for (let round = 0; round < rounds; round++) {
    for (const [k, name] of selected.entries()) {
      await go(['menu', 'tabs'].includes(name) ? 'home' : name)
      await delay(name.startsWith('case/') || name === 'explorations' ? 1300 : 700)
      const variants =
        meta.page.worker ? ['glass'] :
        mode === 'optics'
          ? [
              ['rgb', 'mono', 'clear'],
              ['mono', 'clear', 'rgb'],
              ['clear', 'rgb', 'mono'],
            ][(round + k) % 3]
          : (round + k) % 2
            ? ['flat', 'glass']
            : ['glass', 'flat']
      for (const variant of variants) {
        const flat = variant === 'flat'
        await evaluate(
          "document.documentElement.toggleAttribute('data-test-flat'," +
            flat +
            ");scrollTo({top:0,behavior:'instant'})",
        )
        if (mode === 'optics') {
          await evaluate('(' + setOptics.toString() + ')(' + JSON.stringify(variant) + ')')
        }
        await delay(mode === 'optics' ? 950 : 500)
        // A newly mounted scene may need another GPU map, particularly at DPR 2.
        let before = await sceneState()
        for (let i = 0; !flat && before.filters + before.worker < 3 && i < 50; i++) {
          await delay(100)
          before = await sceneState()
        }
        if (meta.page.worker ? before.worker < 3 : flat ? before.filters > 0 : before.filters < 3)
          throw Error('unexpected optics ' + JSON.stringify(before))
        if (mode === 'optics' && before.displacement !== (variant === 'rgb' ? 12 : 4))
          throw Error('wrong sample count ' + JSON.stringify(before))
        const duration = name === 'tabs' ? 3900 : name === 'menu' ? 3400 : 3000
        await startTrace(
          'disabled-by-default-display.framedisplayed,blink.user_timing,disabled-by-default-devtools.timeline.frame',
        )
        const { frames, ...r } = await evaluate(
          '(' + scenario.toString() + ')(' + JSON.stringify(name) + ',' + duration + ')',
        )
        await delay(140)
        await stopTrace()
        const mark = trace.find((e) => e.name === 'fps-start')
        const start = mark?.ts
        const end = trace.find((e) => e.name === 'fps-end')?.ts
        const active = trace.filter((e) => e.ts >= start && e.ts < end)
        const shown = active
          .filter((e) => e.name === 'Display::FrameDisplayed')
          .map((e) => e.ts / 1000)
          .sort((a, b) => a - b)
        const drawn = active
          .filter((e) => e.name === 'DrawFrame' && e.pid === mark.pid)
          .map((e) => e.ts / 1000)
          .sort((a, b) => a - b)
        const reporters = active
          .filter((e) => e.pid === mark.pid && e.name === 'PipelineReporter' && e.args?.frame_reporter)
          .map((e) => e.args.frame_reporter)
        const states = {}
        for (const e of reporters) states[e.state] = (states[e.state] || 0) + 1
        const raf = stats(frames)
        const display = stats(shown)
        const after = await sceneState()
        const dropped = active.filter((e) => e.pid === mark.pid && e.name === 'DroppedFrame').length
        const elapsed = (end - start) / 1000
        const displayRate = +((shown.length * 1000) / elapsed).toFixed(2)
        console.log(
          round,
          name,
          variant,
          raf.fps,
          raf.p95,
          raf.max,
          displayRate,
          shown.length,
          dropped,
          JSON.stringify(r.actions),
          r.opened,
          r.phase,
          r.playing,
        )
        rows.push({
          round,
          name,
          variant,
          flat,
          raf,
          display,
          renderer: stats(drawn),
          elapsed,
          displayRate,
          dropped,
          states,
          before,
          after,
          ...r,
        })
        if (
          !r.wasVisible ||
          !start ||
          !end ||
          !shown.length ||
          elapsed > duration + 1500 ||
          after.glassErrors.length ||
          (meta.page.worker ? after.worker < 3 || after.mirrors.length > 0 : after.filters !== before.filters) ||
          (name === 'menu' && (!r.opened || r.actions.length !== 5)) ||
          (name === 'tabs' && (!r.phase || r.actions.length !== 6)) ||
          (name === 'explorations' && !r.playing)
        )
          throw Error(
            'Invalid trace ' + JSON.stringify({ name, variant, elapsed, frames: shown.length, after, ...r }),
          )
        await writeFile(output + '.partial', JSON.stringify({ meta, rows, errors, missing: [...missing] }))
      }
    }
  }
  return { rows }
}
