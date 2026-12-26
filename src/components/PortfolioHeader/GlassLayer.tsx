import { useContext, useLayoutEffect, useRef, type ComponentProps, type HTMLAttributes, type ReactElement, type Ref } from 'react'
import { useRender } from '@base-ui/react/use-render'
import { GlassScene, GlassSurface } from '@glass-sdk/liquid-glass'
import { GlassContext } from '@/lib/glass/glassContext'
import { workerMaterial } from '@/lib/glass/workerMaterial'
import type { GlassSurfaceSettings } from '@/lib/glass/glassSettings'
import type { GlassSurfaceHandle } from '../../../vendor/moerat/scene/scene'

export function GlassGroup({ backdrop, ...props }: ComponentProps<'div'> & { backdrop: ReactElement }) {
  const engine = useContext(GlassContext)
  if (engine !== null) return <div {...props} />
  return (
    <GlassScene {...props} appearance="dark" material="clear">
      {backdrop}
      {props.children}
    </GlassScene>
  )
}

type LensProps = HTMLAttributes<HTMLElement> & {
  optics: GlassSurfaceSettings
  radius: 'capsule' | 'circle' | number
  render?: ReactElement<{ ref?: Ref<HTMLElement> }>
  geometry?: ComponentProps<typeof GlassSurface>['geometry']
}

export function GlassLens({ optics, radius, geometry, render = <div />, ...props }: LensProps) {
  const engine = useContext(GlassContext)
  const element = useRef<HTMLElement>(null)
  const layer = useRender({ render, props, ref: element, enabled: engine !== null })
  const handle = useRef<GlassSurfaceHandle | null>(null)
  useLayoutEffect(() => {
    const node = element.current
    if (!engine || !node) return
    const surface = engine.addSurface(node, {
      radius: radius === 'circle' ? 'capsule' : radius, smoothing: 0, bleed: 1,
    })
    handle.current = surface
    const motion = geometry?.(node, () => true)
    const stop = motion && engine.animate(now => !!motion.frame(now))
    return () => {
      stop?.()
      motion?.dispose()
      surface.remove()
      handle.current = null
    }
  }, [engine, radius, geometry])
  useLayoutEffect(() => { handle.current?.update({ optics: workerMaterial(optics) }) }, [engine, optics, radius, geometry])
  if (engine === null) {
    return <GlassSurface {...props} radius={radius} interactive={false} geometry={geometry}
      data-glass-optics={JSON.stringify(optics)} render={render} />
  }
  return layer
}
