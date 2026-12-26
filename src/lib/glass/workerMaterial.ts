import type { Material, Shape } from '../../../vendor/moerat/protocol'
import type { GlassSurfaceSettings } from './glassSettings.ts'
import { menuKinematics, type MenuLayout } from './liquidMenuFlow.ts'
import { mix, smooth, type FlowBox } from './liquidFlow.ts'

/** One unit convention for the original SVG fields and the worker shader.
 * The sign of the light's angle follows screen coordinates (positive y down). */
export function workerMaterial(o: GlassSurfaceSettings): Partial<Material> {
  const color = parseInt(o.fillColor.substring(1), 16)
  return {
    bezel: o.depth, pull: o.refraction * 50, dispersion: o.dispersion * 0.15,
    frost: o.frost, lift: o.shadowLift, gain: o.brightness * (1 - o.shadowLift),
    saturation: o.saturation, lightAngle: (o.lightAngle - 90) * Math.PI / 180,
    shine: o.lightIntensity, sheen: o.splay, shadow: null, hairline: 0,
    tint: [(color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255, o.fillOpacity],
  }
}

function body(box: FlowBox, radius: number, merge: number): Shape {
  const r = Math.min(radius, box.width / 2, box.height / 2)
  return {
    role: 'body', rect: { x: box.left, y: box.top, width: box.width, height: box.height },
    radii: [r, r, r, r], smoothing: 0, merge, fixedMerge: true,
    lift: 0, magnify: 1, alpha: 1, tint: null, light: 0,
  }
}

/** Feed the same moving circles, panel and neck to the GPU's smooth minimum.
 * Only one drop leaves the button at a time. An already detached arrow can
 * stay visible while the language panel opens. */
export function menuShapes(layout: MenuLayout, progress: number, backProgress: number): Shape[] {
  const { size, gap } = layout
  const menu = menuKinematics(layout, progress)
  const back = menuKinematics({ size, width: size, height: size, gap, placement: 'left' }, backProgress)
  const sideways = progress === 0 && backProgress > 0
  const { head, neck } = sideways ? back : menu
  const shapes = [body(head, (sideways ? head.height : head.width) / 2, neck)]
  if (progress > 0) {
    const { width, height } = menu.panel
    shapes.push(body(menu.panel, mix(Math.min(width, height) / 2, 24, smooth(0.1, 0.85, progress)), neck))
  }
  if (backProgress > 0) {
    const { width, height } = back.panel
    shapes.push(body(back.panel, mix(Math.min(width, height) / 2, size / 2, smooth(0.1, 0.85, backProgress)), back.neck))
  }
  return shapes
}
