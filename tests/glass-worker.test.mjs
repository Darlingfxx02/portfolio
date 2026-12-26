import assert from 'node:assert/strict'
import { test } from 'node:test'
import { GLASS_DEFAULTS } from '../src/lib/glass/glassSettings.ts'
import { menuKinematics } from '../src/lib/glass/liquidMenuFlow.ts'
import { menuShapes, workerMaterial } from '../src/lib/glass/workerMaterial.ts'
import { drawDots } from '../vendor/moerat/core/dot-frame.ts'

test('the worker rebuilds the same transparent sky after structured cloning and reduced motion', () => {
  const frame = {
    width: 780, height: 516, cssWidth: 390, cssHeight: 258,
    dots: [[50, 20, 0.81, 0.42], [64.5, 33, 0.61, 0.03]],
  }
  const draw = data => {
    const calls = []
    const ctx = {
      setTransform: (...scale) => calls.push(scale),
      clearRect: (...rect) => calls.push(rect),
      beginPath() {},
      arc(...coords) { calls.push([...coords, this.globalAlpha, this.fillStyle]) },
      fill() {},
    }
    drawDots(ctx, data)
    assert.equal(ctx.globalAlpha, 1)
    return calls
  }
  const reset = [[2, 0, 0, 2, 0, 0], [0, 0, 390, 258]]
  assert.deepEqual(draw(frame), [
    ...reset,
    [50, 20, 0.81, 0, Math.PI * 2, 0.42, '#fff'],
    [64.5, 33, 0.61, 0, Math.PI * 2, 0.03, '#fff'],
  ])
  assert.deepEqual(draw(structuredClone(frame)), draw(frame))
  assert.deepEqual(draw({ ...frame, dots: [] }), reset)
})

test('worker translates the existing two optical profiles without reducing their RGB split', () => {
  for (const [layer, pull, spread, frost] of [['shell', 22, 0.006, 1.25], ['indicator', 8, 0.003, 0.5]]) {
    const o = GLASS_DEFAULTS[layer]
    const gpu = workerMaterial(o)
    assert.equal(gpu.pull, pull)
    assert.equal(gpu.bezel, o.depth)
    assert.equal(gpu.dispersion, spread)
    assert.equal(gpu.frost, frost)
    assert.equal(gpu.gain, o.brightness * (1 - o.shadowLift))
    assert.equal(gpu.lift, o.shadowLift)
    assert.equal(gpu.lightAngle, -Math.PI / 2)
    assert.equal(gpu.shine, o.lightIntensity)
    assert.equal(gpu.sheen, o.splay)
    assert.equal(gpu.tint[3], o.fillOpacity)
  }
})

test('zero refraction, neutral lighting and full-strength dispersion are independently tunable', () => {
  const material = workerMaterial({ ...GLASS_DEFAULTS.shell, refraction: 0, lightIntensity: 0,
    lightAngle: 90, dispersion: 1, fillColor: '#0066ff', fillOpacity: 0 })
  assert.equal(material.pull, 0)
  assert.equal(material.lightAngle, 0)
  assert.equal(material.shine, 0)
  assert.equal(material.dispersion, 0.15)
  assert.deepEqual(material.tint, [0, 0.4, 1, 0])
})

test('both GPU morphs follow the original layout, including the neck and fully detached arrow', () => {
  const box = ({ left, top, width, height }) => ({ x: left, y: top, width, height })
  for (const [size, placement] of [[44, 'above'], [50, 'below']]) {
    const layout = { size, width: 200, height: 102, gap: 10, placement }
    const side = { size, width: size, height: size, gap: 10, placement: 'left', radius: size / 2 }
    assert.equal(menuShapes(layout, 0, 0).length, 1)
    for (let i = 1; i <= 100; i++) {
      const t = i / 100
      for (const [geometry, shapes] of [
        [menuKinematics(side, t), menuShapes(layout, 0, t)],
        [menuKinematics(layout, t), menuShapes(layout, t, 0)],
      ]) {
        assert.equal(shapes.length, 2)
        assert.deepEqual(shapes[0].rect, box(geometry.head))
        assert.deepEqual(shapes[1].rect, box(geometry.panel))
        assert.ok(shapes.every(s => s.fixedMerge && s.merge === geometry.neck && s.smoothing === 0))
      }
      const withBack = menuShapes(layout, t, 1)
      assert.equal(withBack.length, 3)
      assert.deepEqual(withBack[2].rect, { x: -size - 10, y: 0, width: size, height: size })
      assert.equal(withBack[2].merge, 0)
    }
  }
})
