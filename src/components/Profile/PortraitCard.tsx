import { useEffect, useRef, useState } from 'react'
import { createPortraitRenderer } from './portraitRenderer'
import styles from './Profile.module.css'

const restingPitch = 0.085
const restingYaw = 0.155

function pointerAxis(position: number, start: number, size: number) {
  return Math.max(-1, Math.min(1, 2 * (position - start) / size - 1))
}

export function PortraitCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    const card = cardRef.current
    const photo = photoRef.current
    const canvas = canvasRef.current
    if (!card || !photo || !canvas) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let renderer: ReturnType<typeof createPortraitRenderer> = null
    let disposed = false
    let frame = 0
    let lastFrameTime = 0
    let lastDrawTime = -Infinity
    let visible = false
    let width = 0
    let height = 0
    let pitch = restingPitch
    let yaw = restingYaw
    let targetPitch = pitch
    let targetYaw = yaw

    const animate = (time: number) => {
      frame = 0
      if (!renderer || !width || !height || document.hidden) return
      const weight = motion.matches ? 1 : 1 - Math.exp(-(lastFrameTime ? time - lastFrameTime : 16) / 75)
      pitch += (targetPitch - pitch) * weight
      yaw += (targetYaw - yaw) * weight
      const settled = Math.abs(targetPitch - pitch) + Math.abs(targetYaw - yaw) < 0.001
      if (settled) {
        pitch = targetPitch
        yaw = targetYaw
      }
      const animateFoil = visible && !motion.matches
      if (!settled || !animateFoil || time - lastDrawTime >= 1000 / 30) {
        const phase = motion.matches ? 0 : (time * 0.00052) % (2 * Math.PI)
        renderer.draw(width, height, pitch, yaw, phase)
        lastDrawTime = time
      }
      lastFrameTime = settled ? 0 : time
      if (!settled || animateFoil) frame = window.requestAnimationFrame(animate)
    }
    const scheduleDraw = () => {
      if (renderer && !frame) frame = window.requestAnimationFrame(animate)
    }
    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.round(canvas.clientWidth * pixelRatio))
      height = Math.max(1, Math.round(canvas.clientHeight * pixelRatio))
      scheduleDraw()
    }
    const initialize = async () => {
      try {
        await photo.decode()
        if (disposed || renderer) return
        renderer = createPortraitRenderer(canvas, photo)
        if (!renderer) return
        resize()
        renderer.draw(width, height, pitch, yaw, 0)
        setRendered(true)
      } catch {
        // The original portrait remains visible if the image or GPU setup fails.
      }
    }
    const resetTilt = () => {
      targetPitch = restingPitch
      targetYaw = restingYaw
      scheduleDraw()
    }
    const move = (event: PointerEvent) => {
      if (motion.matches || !renderer) return
      const rect = card.getBoundingClientRect()
      targetPitch = restingPitch - pointerAxis(event.clientY, rect.top, rect.height) * 0.28
      targetYaw = restingYaw - pointerAxis(event.clientX, rect.left, rect.width) * 0.33
      scheduleDraw()
    }
    const releaseTouch = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') resetTilt()
    }
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      lastFrameTime = 0
      renderer?.dispose()
      renderer = null
    }
    const loseContext = (event: Event) => {
      event.preventDefault()
      stop()
      setRendered(false)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      scheduleDraw()
    })
    visibilityObserver.observe(card)
    document.addEventListener('visibilitychange', scheduleDraw)
    window.addEventListener('resize', resize)
    motion.addEventListener('change', resetTilt)
    card.addEventListener('pointermove', move)
    card.addEventListener('pointerdown', move)
    card.addEventListener('pointerleave', resetTilt)
    card.addEventListener('pointercancel', resetTilt)
    card.addEventListener('pointerup', releaseTouch)
    canvas.addEventListener('webglcontextlost', loseContext)
    canvas.addEventListener('webglcontextrestored', initialize)
    void initialize()

    return () => {
      disposed = true
      stop()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      document.removeEventListener('visibilitychange', scheduleDraw)
      window.removeEventListener('resize', resize)
      motion.removeEventListener('change', resetTilt)
      card.removeEventListener('pointermove', move)
      card.removeEventListener('pointerdown', move)
      card.removeEventListener('pointerleave', resetTilt)
      card.removeEventListener('pointercancel', resetTilt)
      card.removeEventListener('pointerup', releaseTouch)
      canvas.removeEventListener('webglcontextlost', loseContext)
      canvas.removeEventListener('webglcontextrestored', initialize)
    }
  }, [])

  return (
    <div className={styles.portrait} ref={cardRef} data-rendered={rendered ? '' : undefined} aria-hidden>
      <img
        ref={photoRef}
        className={styles.portraitImage}
        src="/about/portrait-card-v1.webp"
        alt=""
        width={768}
        height={1152}
        fetchPriority="high"
        draggable={false}
      />
      <canvas ref={canvasRef} className={styles.portraitCanvas} />
    </div>
  )
}
