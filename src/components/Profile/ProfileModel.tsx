import { useEffect, useRef, useState } from 'react'
import styles from './Profile.module.css'
import type { createProfileModelRenderer } from './profileModelRenderer'
import { pepeExpressionAt } from './pepeExpressions'

const models = {
  lego: {
    url: '/about/lego-minifigure.glb',
    poster: '/about/lego-minifigure-preview.png',
    posterSize: 512,
    framing: 'waist-up',
    restingPitch: 0.14,
    restingYaw: -0.19,
    normalizeSpecular: false,
  },
  pepe: {
    url: '/about/pepe.glb',
    poster: '/about/pepe-preview.webp',
    posterSize: 440,
    framing: 'full',
    restingPitch: 0.025,
    restingYaw: 0.13,
    normalizeSpecular: true,
  },
} as const

export function ProfileModel({ model }: { model: keyof typeof models }) {
  const asset = models[model]
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [renderedUrl, setRenderedUrl] = useState<string>()

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const touchInput = window.matchMedia('(pointer: coarse)')
    const controller = new AbortController()
    const { restingPitch, restingYaw } = asset
    let renderer: Awaited<ReturnType<typeof createProfileModelRenderer>> | undefined
    let pitch = restingPitch
    let yaw = restingYaw
    let targetPitch = pitch
    let targetYaw = yaw
    let frame = 0
    let wake = 0
    let inView = false
    let initializationStarted = false
    let contextLost = false
    let faceStartedAt: number | undefined
    let lastDrawAt = -Infinity

    const canAnimateFace = () => renderer?.hasFaceAnimation && inView && !contextLost && !motion.matches && !document.hidden
    const draw = (time: number) => {
      frame = 0
      const settled = Math.abs(targetPitch - pitch) + Math.abs(targetYaw - yaw) < 0.001
      const animateFace = canAnimateFace()
      if (settled && animateFace && touchInput.matches && time - lastDrawAt < 1000 / 30 - 1) {
        scheduleDraw()
        return
      }
      const weight = settled || motion.matches ? 1 : 0.16
      pitch += (targetPitch - pitch) * weight
      yaw += (targetYaw - yaw) * weight
      const face = animateFace ? pepeExpressionAt(time - (faceStartedAt ??= time)) : undefined
      renderer?.draw(pitch, yaw, face)
      lastDrawAt = time
      if (weight < 1 || face?.wait === 0) scheduleDraw()
      else if (face) wake = window.setTimeout(scheduleDraw, face.wait)
    }
    const scheduleDraw = () => {
      window.clearTimeout(wake)
      if (renderer && inView && !frame && !contextLost && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const cancelDraw = () => {
      window.clearTimeout(wake)
      cancelAnimationFrame(frame)
      frame = 0
    }
    const updatePlayback = () => {
      if (!canAnimateFace()) faceStartedAt = undefined
      if (inView && !document.hidden) scheduleDraw()
      else cancelDraw()
    }
    const resize = () => {
      if (!renderer || !container.clientWidth || !container.clientHeight) return
      renderer.resize(container.clientWidth, container.clientHeight)
      scheduleDraw()
    }
    const reset = () => {
      targetPitch = restingPitch
      targetYaw = restingYaw
      scheduleDraw()
    }
    const motionChange = () => {
      reset()
      updatePlayback()
    }
    const move = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== 'mouse') return
      const bounds = container.getBoundingClientRect()
      targetPitch = restingPitch + ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.38
      targetYaw = restingYaw + ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.8
      scheduleDraw()
    }
    const loseContext = (event: Event) => {
      event.preventDefault()
      contextLost = true
      faceStartedAt = undefined
      cancelDraw()
      setRenderedUrl(undefined)
    }
    const restoreContext = () => {
      contextLost = false
      resize()
      if (renderer) setRenderedUrl(asset.url)
    }

    const initialize = async () => {
      try {
        const { createProfileModelRenderer } = await import('./profileModelRenderer')
        controller.signal.throwIfAborted()
        const result = await createProfileModelRenderer(canvas, controller.signal, asset)
        if (controller.signal.aborted) {
          result.dispose()
          return
        }
        renderer = result
        resize()
        renderer.draw(pitch, yaw)
        setRenderedUrl(asset.url)
      } catch {
        // Keep the still image visible if the mesh or WebGL is unavailable.
      }
    }

    const observer = new ResizeObserver(resize)
    const intersection = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView && !initializationStarted) {
        initializationStarted = true
        void initialize()
      }
      updatePlayback()
    })
    observer.observe(container)
    intersection.observe(container)
    container.addEventListener('pointermove', move)
    container.addEventListener('pointerleave', reset)
    motion.addEventListener('change', motionChange)
    document.addEventListener('visibilitychange', updatePlayback)
    canvas.addEventListener('webglcontextlost', loseContext)
    canvas.addEventListener('webglcontextrestored', restoreContext)

    return () => {
      controller.abort()
      cancelDraw()
      observer.disconnect()
      intersection.disconnect()
      renderer?.dispose()
      container.removeEventListener('pointermove', move)
      container.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', motionChange)
      document.removeEventListener('visibilitychange', updatePlayback)
      canvas.removeEventListener('webglcontextlost', loseContext)
      canvas.removeEventListener('webglcontextrestored', restoreContext)
    }
  }, [asset])

  return (
    <div
      className={styles.profileModel}
      ref={containerRef}
      data-framing={asset.framing}
      data-rendered={renderedUrl === asset.url ? '' : undefined}
      aria-hidden
    >
      <img src={asset.poster} alt="" width={asset.posterSize} height={asset.posterSize} fetchPriority="high" draggable={false} />
      <canvas ref={canvasRef} />
    </div>
  )
}
