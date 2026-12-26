// Runs via glass-bench.mjs in its disposable profile. No changes to the site bundle.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

function ready() {
  const style = document.createElement('style')
  style.textContent = `
    html[data-proof="page"] header:has(> .lg-scene) {opacity:0!important}
    html[data-proof="mirror"] .lg-content {filter:none!important}
    html[data-proof="mirror"] .lg-scene > :is(.lg-surface,.lg-glass-layer,button,a,svg:not([width="0"])),
    html[data-proof="mirror"] .lg-scene :is(.lg-tabs-list, [role=tablist]) {opacity:0!important}
    html[data-proof="bg"] [role=tab] [data-language],
    html[data-proof="bg"] [role=tab] [data-label-layer] {visibility:hidden!important}
    html[data-proof="selected"] [role=tablist] [data-glass-optics] {background:rgb(0 0 0 / 55%)!important;box-shadow:inset 0 0 0 1px rgb(255 255 255 / 28%)!important}
    html[data-tint] [role=tablist] {background:rgb(20 20 22 / 70%)!important}
  `
  document.head.append(style)
  window.glassMode = (mode, tint = false) => {
    document.documentElement.dataset.proof = mode
    document.documentElement.toggleAttribute('data-tint', tint)
  }
  window.optics = (kind) => {
    for (const node of document.querySelectorAll('[data-glass-optics]')) {
      if (!node.dataset.originalOptics) node.dataset.originalOptics = node.dataset.glassOptics
      const settings = JSON.parse(node.dataset.originalOptics)
      if (kind !== 'glass') settings.dispersion = 0
      if (kind === 'tint') settings.frost = 3
      node.dataset.glassOptics = JSON.stringify(settings)
    }
  }
  window.centerElement = (selector, fraction) => {
    const el = document.querySelector(selector)
    if (!el) throw Error(selector)
    const b = el.getBoundingClientRect()
    scrollTo({ top: scrollY + b.top + fraction * b.height - 39, behavior: 'instant' })
    return { selector, height: b.height, center: el.getBoundingClientRect().top + fraction * b.height }
  }
  window.measureVisual = () => {
    const scenes = [...document.querySelectorAll('.lg-scene')]
    const scene = scenes[1]
    const mirror = scene.querySelector('.lg-content [inert]')
    const rect = (node) => {
      const { x, y, width, height } = node.getBoundingClientRect()
      return [x, y, width, height]
    }
    const labels = [...document.querySelectorAll('#tab-home,#tab-explorations,#tab-about')].map((tab) => {
      const label = tab.querySelector('[data-label-layer="ru"]')
      return { id: tab.id, box: rect(label), color: getComputedStyle(tab).color }
    })
    return {
      hash: location.hash,
      y: scrollY,
      width: innerWidth,
      height: innerHeight,
      visible: document.visibilityState,
      scenes: scenes.map((scene) => ({
        box: rect(scene),
        filter: getComputedStyle(scene.querySelector('.lg-content')).filter,
        maps: scene.querySelectorAll('feDisplacementMap').length,
      })),
      labels,
      mirror: rect(mirror),
      original: rect(
        (document.querySelector('#top') || document.querySelector('main[data-case]:not([inert] *)'))
          .parentElement,
      ),
      videos: [...document.querySelectorAll('video:not([inert] *)')].map((v) => ({
        box: rect(v),
        time: v.currentTime,
        playing: !v.paused,
      })),
      media: [...mirror.querySelectorAll('canvas')]
        .filter((e) => e.getBoundingClientRect().height > 0)
        .map((e) => [...rect(e), e.width, e.height]),
      errors: window.glassErrors,
    }
  }
}
function addFixture(kind) {
  const home = document.getElementById('panel-home')
  if (!document.getElementById('proof-field')) {
    const el = document.createElement('div')
    el.id = 'proof-field'
    el.style.cssText =
      'position:absolute;inset:0 0 auto;height:3400px;z-index:40;pointer-events:none;animation:none'
    home.append(el)
  }
  const el = document.getElementById('proof-field')
  const bgs = {
    white: '#fff',
    bars: 'repeating-linear-gradient(90deg, #fff 0 2px,#111 2px 6px, #ddd 6px 7px, #111 7px 12px)',
    spectrum:
      'repeating-linear-gradient(#ff0000 0px, #ffff00 40px, #00ff00 80px,#00ffff 120px, #0000ff 160px,#ff00ff 200px,#ff0000 240px)',
    grid: 'repeating-linear-gradient(0deg,#fff 0 1px,transparent 1px 14px),repeating-linear-gradient(90deg,#fff 0 1px,#105eb2 1px 14px)',
  }
  el.style.background = bgs[kind]
  scrollTo({ top: 431, behavior: 'instant' })
}

export async function runVisual({ meta, send, evaluate, output }) {
  if (meta.features.gpu_compositing !== 'enabled' || !meta.page.adapter || meta.page.adapter.at(-1))
    throw Error('GPU unavailable')
  const folder = output.replace(/\.json$/, '') + '-images'
  await mkdir(folder, { recursive: true })
  const js = (fn, ...args) =>
    evaluate('(' + fn.toString() + ')(' + args.map((a) => JSON.stringify(a)).join(',') + ')')
  const wait = async (test) => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(test)) return
      await delay(100)
    }
    throw Error('Timed out waiting for ' + test)
  }
  const resize = async (width, height) => {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: meta.page.dpr,
      mobile: false,
    })
    await delay(550)
  }
  await js(ready)
  const checks = []
  const parity = meta.mode === 'parity'
  const shot = async (name, clip) => {
    const { data } = await send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: false,
      clip,
    })
    await writeFile(join(folder, name + '.png'), Buffer.from(data, 'base64'))
  }
  const go = async (hash, selector) => {
    await evaluate('glassMode("normal");optics("glass");location.hash=' + JSON.stringify(hash))
    await wait('!!document.querySelector(' + JSON.stringify(selector) + ')')
    await delay(1050)
  }
  const place = async (selector, fraction = 0.5) => {
    const b = await evaluate('centerElement(' + JSON.stringify(selector) + ',' + fraction + ')')
    await delay(620)
    return b
  }
  async function capture(name, focus = {}, type = 'nav') {
    await wait(
      "[...document.querySelectorAll('.lg-content')].filter(e=>getComputedStyle(e).filter.includes('url(')).length===3",
    )
    const box = await evaluate('measureVisual()')
    if (box.errors.length || box.visible !== 'visible')
      throw Error('Invalid page state ' + JSON.stringify(box))
    const [x, y, w, h] = box.scenes[type === 'nav' ? 1 : type === 'cv' ? 2 : 0].box
    const clip = {
      x: type === 'nav' ? Math.floor(box.width / 2 - 250) : type === 'cv' ? box.width - 135 : 0,
      y: box.y,
      width: type === 'nav' ? 500 : type === 'cv' ? 135 : 270,
      height: type === 'menu' ? 220 : 116,
      scale: 1,
    }
    const record = { name, type, focus, box, clip, files: [] }
    const take = async (suffix, state = 'normal', tint = false) => {
      await evaluate('glassMode(' + JSON.stringify(state) + ',' + tint + ')')
      await delay(95)
      await shot(name + '-' + suffix, clip)
      record.files.push(suffix)
    }
    await take('glass')
    if (parity) {
      if (name === 'video' || name === 'sky') await take('mirror', 'mirror')
      if (name === 'white' || name === 'cards') await take('bg', 'bg')
      await evaluate('glassMode("normal")')
      checks.push(record)
      return
    }
    await take('page', 'page')
    await take('mirror', 'mirror')
    if (type === 'nav' && box.labels.length) await take('bg', 'bg')
    await evaluate('glassMode("normal");optics("mono")')
    await delay(450)
    record.mono = await evaluate("document.querySelectorAll('.lg-scene feDisplacementMap').length")
    await take('mono')
    if (type === 'nav' && box.labels.length) {
      await evaluate('optics("tint")')
      await delay(400)
      await take('tint', 'normal', true)
      await take('tintbg', 'bg', true)
      await take('selected', 'selected', true)
    }
    await evaluate('glassMode("normal");optics("glass")')
    await delay(460)
    checks.push(record)
    console.log(
      name,
      box.y,
      focus.center,
      box.scenes.map((s) => s.maps),
      record.mono,
      x,
      y,
      w,
      h,
    )
    await writeFile(output + '.partial', JSON.stringify({ meta, checks }))
  }
  await resize(1440, 660)
  await capture('sky')
  await capture('avatar', await place('#panel-home header :is(video, canvas)', 0.45))
  await capture('type', await place('#panel-home > section > p', 0.43))
  await capture('heat', await place('#usage', 0.61))
  await go('explorations', '#panel-explorations')
  const video = '#panel-explorations video'
  const focus = await place(video, 0.43)
  await wait("document.querySelector('#panel-explorations video').readyState>=2")
  await evaluate(
    "window.demo=document.querySelector('#panel-explorations video');demo.pause(); demo.currentTime=Math.min(2,demo.duration/2)",
  )
  await wait('!demo.seeking && demo.readyState>=2')
  await delay(420)
  await capture('video', focus)
  let scan
  const live = []
  if (!parity) {
    // Sample the heaviest moving strip in the movie instead of its static wallpaper.
    scan = await evaluate(`(async()=>{
    demo.pause()
    const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true})
    c.width=100;c.height=72
    let best=-1, winner
    for(const seconds of [.15, .32, .5, .67, .82]){
      const target=seconds*demo.duration
      const samples=[]
      for(const dt of [0,.5]){
        await new Promise(resolve=>{demo.addEventListener('seeked',resolve,{once:true});demo.currentTime=target+dt})
        ctx.drawImage(demo,0,0,100,72)
        samples.push(ctx.getImageData(0,0,100,72).data)
      }
      for(let y=7;y<65;y++){
        let delta=0
        for(let row=y-3;row<=y+3;row++)for(let x=32;x<68;x++){
          const i=4*(row*100+x)
          for(let k=0;k<3;k++)delta+=Math.abs(samples[1][i+k]-samples[0][i+k])
        }
        if(delta>best){best=delta;winner={seconds:target,ratio:y/72,delta}}
      }
    }
    demo.currentTime=winner.seconds
    return winner
  })()`)
    await place(video, scan.ratio)
    await evaluate('demo.play()')
    await delay(45)
    for (let n = 0; n < 6; n++) {
      live.push(await evaluate('measureVisual()'))
      await shot('play-' + n, { ...checks.at(-1).clip, y: live.at(-1).y })
      await delay(160)
    }
    await evaluate('demo.pause()')
  }
  await capture('cards', await place('#panel-explorations img[src*="kyc-flow"]', 0.4))
  await capture('art', await place('#panel-explorations img[src*="play-button"]', 0.52))
  await resize(1440, 510)
  await go('about', '#panel-about')
  await evaluate(
    "document.querySelectorAll('#panel-about [class*=photoTrack]').forEach(e=>e.getAnimations().forEach(a=>{a.pause();a.currentTime=5300}))",
  )
  await capture('photo', await place('#panel-about [class*=photoSharpRail] img', 0.5))
  await go('case/uxart', 'main[data-case="uxart"]:not([inert] *)')
  await capture(
    'uxart',
    await place('main[data-case="uxart"]:not([inert] *) img[src*="bani-final-hero"]', 0.4),
  )
  await go('case/zinda', 'main[data-case="zinda"]:not([inert] *)')
  await capture('zinda', await place('main[data-case="zinda"]:not([inert] *) img[src*="hero.webp"]', 0.42))
  await go('home', '#panel-home:not([hidden])')
  await js(addFixture, 'white')
  await delay(750)
  await capture('white')
  await capture('cv', {}, 'cv')
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await wait("!!document.querySelector('[data-liquid-menu-state=open]')")
  await delay(600)
  await capture('language', {}, 'menu')
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await wait("!!document.querySelector('[data-liquid-menu-state=closed]')")
  await js(addFixture, 'grid')
  await delay(600)
  await capture('grid')
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await wait("!!document.querySelector('[data-liquid-menu-state=open]')")
  await delay(600)
  await capture('gridmenu', {}, 'menu')
  await evaluate("document.querySelector('button[aria-haspopup=menu]').click()")
  await wait("!!document.querySelector('[data-liquid-menu-state=closed]')")
  await js(addFixture, 'bars')
  await delay(600)
  await capture('bars')
  if (parity) {
    // Sample multiple frames inside a scroll and a reversal. Waiting for the
    // idle map count alone would miss a temporary switch to one sample.
    const samples = await js(async () => {
      const start = scrollY
      const scenes = [...document.querySelectorAll('.lg-scene')]
      const frames = []
      for (const dy of [0, 20, 40, 60, 80, 60, 40, 20, 0]) {
        scrollTo({ top: start + dy, behavior: 'instant' })
        await new Promise(requestAnimationFrame)
        const maps = scenes.map(scene => scene.querySelectorAll('feDisplacementMap').length)
        const tabFilter = getComputedStyle(scenes[1].querySelector('.lg-content')).filter
        if (maps.join() !== '3,6,3' || (tabFilter.match(/url\(/g) ?? []).length !== 2)
          throw Error('Missing RGB stage at scroll offset ' + dy + ': ' + maps + ' ' + tabFilter)
        frames.push(maps)
      }
      return frames
    })
    // An active filter URL alone does not prove that SVG pixels reached the
    // screen. A magenta input must survive the glass over a monochrome field.
    await evaluate(`document.head.appendChild(document.createElement('style')).textContent =
      '.lg-content{background:#ff00ae!important}.lg-content > *{opacity:0!important}'`)
    await delay(350)
    const { data } = await send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: false,
      clip: checks.at(-1).clip,
    })
    const marker = await js(async (png) => {
      const image = new Image()
      image.src = 'data:image/png;base64,' + png
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 500
      canvas.height = 116
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0, 500, 116)
      return Array.from(ctx.getImageData(210, 24, 1, 1).data)
    }, data)
    if (marker[0] - marker[1] < 30 || marker[2] - marker[1] < 20)
      throw Error('Glass lost its input: ' + marker)
    return { checks, marker, samples }
  }
  await js(addFixture, 'spectrum')
  await resize(900, 340)
  await delay(750)
  const movement = await measureScroll({ send, evaluate, shot })
  return { checks, live, scan, movement }
}

async function measureScroll({ send, evaluate, shot }) {
  const state = await evaluate('measureVisual()')
  const sweeps = []
  for (const speed of [0, 720, 1500]) {
    const count = speed ? 22 : 4
    await evaluate('scrollTo({top:250,behavior:"instant"})')
    await delay(350)
    const task = speed
      ? send('Input.synthesizeScrollGesture', {
          x: 453,
          y: 195,
          yDistance: -Math.round(speed * 1.6),
          speed,
          gestureSourceType: 'mouse',
        })
      : null
    if (task) await delay(110)
    const samples = []
    for (let i = 0; i < count; i++) {
      const before = await evaluate('[performance.now(),scrollY]')
      await shot('scroll-' + speed + '-' + i)
      samples.push([before, await evaluate('[performance.now(),scrollY]')])
      await delay(24)
    }
    if (task) await task
    await delay(240)
    await shot('end-' + speed)
    sweeps.push({ speed, samples, final: await evaluate('scrollY') })
  }
  return { state, sweeps }
}

// Capture the compositor's filmstrip without requesting a screenshot per frame.
export async function runMotion({ meta, send, evaluate, output, trace, setOptics }) {
  if (meta.features.gpu_compositing !== 'enabled' || !meta.page.adapter || meta.page.adapter.at(-1))
    throw Error('GPU unavailable')
  const folder = output.replace(/\.json$/, '') + '-images'
  await mkdir(folder, { recursive: true })
  const js = (fn, ...args) =>
    evaluate('(' + fn.toString() + ')(' + args.map((a) => JSON.stringify(a)).join(',') + ')')
  await js(ready)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 900,
    height: 340,
    deviceScaleFactor: meta.page.dpr,
    mobile: false,
  })
  await delay(800)
  const shots = []
  async function film(label, top, distance, speed) {
    await evaluate('scrollTo({top:' + top + ',behavior:"instant"})')
    await delay(500)
    const start = await evaluate('measureVisual()')
    if (start.scenes.length !== 3 || start.scenes.some((s) => !s.maps || s.filter === 'none'))
      throw Error('inactive filter')
    trace.length = 0
    await send('Page.startScreencast', { format: 'jpeg', quality: 94, everyNthFrame: 1 })
    await delay(250)
    const begin = await evaluate('performance.timeOrigin+performance.now()')
    await send('Input.synthesizeScrollGesture', {
      x: 453,
      y: 195,
      yDistance: -distance,
      speed,
      gestureSourceType: 'mouse',
    })
    const end = await evaluate('performance.timeOrigin+performance.now()')
    await delay(500)
    await send('Page.stopScreencast')
    const frames = trace.filter((e) => Number.isFinite(e.ts)).sort((a, b) => a.ts - b.ts)
    if (!frames.length) throw Error('Missing screencast')
    const times = []
    for (const [i, e] of frames.entries()) {
      const bytes = Buffer.from(e.data, 'base64')
      await writeFile(join(folder, label + '-' + i + '.jpg'), bytes)
      times.push(+(e.ts - begin).toFixed(2))
    }
    const finish = await evaluate('measureVisual()')
    const duration = end - begin
    console.log(
      label,
      frames.length,
      start.y,
      finish.y,
      duration,
      start.scenes.map((s) => s.maps),
    )
    shots.push({ label, top, distance, speed, start, finish, times, duration })
    await writeFile(output + '.partial', JSON.stringify({ meta, shots }))
  }
  await film('real', 200, 660, 690)
  await js(addFixture, 'spectrum')
  await delay(500)
  const variants = [
    ['normal', 'glass'],
    ['mono', 'mono'],
  ]
  if (process.env.REVERSE === '1') variants.reverse()
  for (const [tag, optics] of variants) {
    await js(setOptics, optics)
    await delay(650)
    for (const speed of [720, 1500]) {
      const dy = Math.round(1.6 * speed)
      await film(tag + speed, 250, dy, speed)
      await film(tag + 'back' + speed, 250 + dy, -dy, speed)
    }
  }
  return { shots, glassErrors: await evaluate('window.glassErrors') }
}
