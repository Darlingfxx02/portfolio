import { useLayoutEffect, useState, type ReactNode } from 'react'
import { createGlassScene, type GlassScene } from '../../../vendor/moerat/scene/scene'
import { GlassContext } from '@/lib/glass/glassContext'
import { attachGlassMeter } from '@/lib/glass/glassMeter'

/** Add real media once per page. The display list tracks text, images,
 * nested scrollers and document scroll without making copies of the DOM. */
function watchSources(scene: GlassScene) {
  const active = new Map<Element, () => void>()
  function visit(node: Node, added: boolean) {
    if (!(node instanceof Element)) return
    if (node instanceof HTMLVideoElement || node instanceof HTMLCanvasElement) {
      if (!added) {
        active.get(node)?.()
        active.delete(node)
      } else if (!node.hasAttribute('data-lg-canvas') && !active.has(node)) {
        active.set(node, scene.addSource(node))
      }
    } else {
      node.querySelectorAll('video, canvas').forEach(child => visit(child, added))
    }
  }
  visit(scene.root, true)
  const observer = new MutationObserver(records => {
    for (const record of records) {
      record.removedNodes.forEach(node => visit(node, false))
      record.addedNodes.forEach(node => visit(node, true))
    }
  })
  observer.observe(scene.root, { childList: true, subtree: true })
  return () => {
    observer.disconnect()
    active.forEach(stop => stop())
    active.clear()
  }
}

export function GlassProvider({ children }: { children: ReactNode }) {
  const [engine, setEngine] = useState<GlassScene | undefined | null>()
  useLayoutEffect(() => {
    if (import.meta.env.DEV && engine !== undefined && new URLSearchParams(location.search).get('glassPerf') === '1') {
      return attachGlassMeter(engine)
    }
  }, [engine])
  useLayoutEffect(() => {
    let disposed = false
    let release: (() => void) | undefined
    // Defer through StrictMode's provisional mount to avoid a second worker.
    queueMicrotask(() => {
      if (disposed) return
      const legacy = import.meta.env.DEV && new URLSearchParams(location.search).get('renderer') === 'svg'
      if (legacy || !HTMLCanvasElement.prototype.transferControlToOffscreen || !window.Worker) {
        setEngine(null)
        return
      }
      const scene = createGlassScene({
        root: document.getElementById('root')!, appearance: 'dark', material: 'clear',
        adaptive: false, backdrop: '#000',
        onError: () => {
          if (!disposed) {
            setEngine(null)
            queueMicrotask(() => { release?.(); release = undefined })
          }
        },
      })
      if (scene.error) {
        scene.destroy()
        setEngine(null)
        return
      }
      const stop = watchSources(scene)
      release = () => { stop(); scene.destroy() }
      setEngine(scene)
    })
    return () => { disposed = true; release?.() }
  }, [])
  return <GlassContext value={engine}>{children}</GlassContext>
}
