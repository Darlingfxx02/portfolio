import assert from 'node:assert/strict'
import { test } from 'node:test'

test('delegated sounds handle replaced icons and ignore stationary hover changes', async (t) => {
  const listeners = new Map()
  const tones = []
  const parameter = { setValueAtTime() {}, setTargetAtTime() {} }
  class FakeElement {
    constructor(tag, attributes = {}) { this.tag = tag; this.attributes = attributes }
    matches() { return this.tag === 'button' }
    closest() { return this.matches() ? this : null }
    getAttribute(name) { return this.attributes[name] ?? null }
  }
  class FakeAudioContext {
    state = 'running'
    currentTime = 1
    destination = {}
    createOscillator() {
      let frequency
      return {
        frequency: { setValueAtTime(value) { frequency = value } },
        connect() {}, start() { tones.push(frequency) }, stop() {},
      }
    }
    createGain() { return { gain: parameter, connect() {} } }
  }
  for (const [name, value] of Object.entries({
    Element: FakeElement,
    window: {
      AudioContext: FakeAudioContext,
      addEventListener() {},
      matchMedia: () => ({ matches: false }),
    },
    document: { addEventListener: (name, listener) => listeners.set(name, listener) },
  })) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { value, configurable: true })
    t.after(() => {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor)
      else delete globalThis[name]
    })
  }

  const { initSfx } = await import('../src/lib/sound.ts')
  initSfx()
  const handler = listeners.get('click')
  const removedIcon = new FakeElement('svg')
  handler({ target: removedIcon, composedPath: () => [removedIcon] })
  assert.deepEqual(tones, [], 'A non-interactive target stays silent')
  const optedOut = new FakeElement('button', { 'data-sfx-click': 'off' })
  handler({ target: removedIcon, composedPath: () => [removedIcon, optedOut] })
  assert.deepEqual(tones, [], 'Explicit sound opt-out is preserved')
  const button = new FakeElement('button')
  handler({ target: removedIcon, composedPath: () => [removedIcon, button] })
  assert.deepEqual(tones, [800], 'A detached SVG still plays exactly one click tone')

  listeners.get('pointerover')?.({ target: button, pointerType: 'mouse' })
  assert.deepEqual(tones, [800], 'Scrolling a control under the pointer stays silent')
  const move = listeners.get('pointermove')
  move({ target: button, pointerType: 'touch' })
  assert.deepEqual(tones, [800], 'Touch scrolling stays silent')
  move({ target: button, pointerType: 'mouse' })
  move({ target: button, pointerType: 'mouse' })
  assert.deepEqual(tones, [800, 1300], 'Moving over a control plays one hover tone')
})
