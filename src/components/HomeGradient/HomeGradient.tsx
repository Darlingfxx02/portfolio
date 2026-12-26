import { useEffect, useRef, type CSSProperties } from 'react'
import { paintRibbonGradient, type RibbonPalette } from './ribbonGradient'
import { dotFrames, drawDots, type DotFrame } from '../../../vendor/moerat/core/dot-frame'
import styles from './HomeGradient.module.css'

const DOT_SPACING = 22
const DOT_ROW_SPACING = 13
const INITIAL_TIME = 1.15
const dotGridStyle = {
  '--dot-spacing': `${DOT_SPACING}px`,
  '--dot-row-spacing': `${DOT_ROW_SPACING}px`,
} as CSSProperties

type Star = {
  x: number
  y: number
  offset: number
  period: number
  brightness: number
}

function fraction(seed: number) {
  const mixed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b)
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 0x100000000
}

function starsForSize(width: number, height: number) {
  const stars: Star[] = []
  for (let row = 0, y = DOT_ROW_SPACING / 2; y < height; row++, y += DOT_ROW_SPACING) {
    const firstX = DOT_SPACING / 4 + (row % 2) * DOT_SPACING / 2
    for (let column = 0, x = firstX; x < width; column++, x += DOT_SPACING) {
      const seed = Math.imul(row + 1, 0x9e3779b1) ^ Math.imul(column + 1, 0x85ebca77)
      if (fraction(seed) >= 0.09) continue
      const period = 6 + fraction(seed ^ 0xb5297a4d) * 6
      stars.push({
        x,
        y,
        period,
        offset: fraction(seed ^ 0x68e31da4) * period,
        brightness: 0.62 + fraction(seed ^ 0x1b56c4e9) * 0.38,
      })
    }
  }
  return stars
}

function starDots(stars: Star[], time: number) {
  const dots: DotFrame['dots'] = []
  for (const star of stars) {
    const progress = ((time + star.offset) % star.period) / 2.4
    if (progress >= 1) continue
    const glow = Math.sin(progress * Math.PI) ** 2
    dots.push([star.x, star.y, 0.59 + 0.29 * glow, glow * star.brightness])
  }
  return dots
}

export function HomeGradient({ showColor, palette }: { showColor: boolean; palette?: RibbonPalette }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const starsCanvas = useRef<HTMLCanvasElement>(null)
  const glowColors = palette ? {
    '--glow-start': palette[0],
    '--glow-middle-start': palette[1],
    '--glow-middle-end': palette[2],
    '--glow-end': palette[3],
  } as CSSProperties : undefined

  useEffect(() => {
    const element = canvas.current
    const colorLayer = element?.parentElement
    const starLayer = starsCanvas.current
    const context = element?.getContext('2d')
    if (!element || !colorLayer || !context || !starLayer) return
    const starContext = starLayer.getContext('2d')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let time = 0
    let previousFrame = 0
    let frame = 0
    let visible = false
    let stars: Star[] = []
    let starsWidth = 0
    let starsHeight = 0

    const paintColor = () => {
      context.setTransform(element.width, 0, 0, element.height, 0, 0)
      context.clearRect(0, 0, 1, 1)
      paintRibbonGradient(context, time, palette)
    }

    const paintStarLayer = () => {
      if (starContext) {
        const layer = {
          width: starLayer.width, height: starLayer.height, cssWidth: starsWidth, cssHeight: starsHeight,
          dots: reducedMotion.matches ? [] : starDots(stars, INITIAL_TIME + time),
        }
        drawDots(starContext, layer)
        dotFrames.set(starLayer, layer)
        starLayer.dispatchEvent(new Event('glass:frame'))
      }
    }

    const animate = (now: number) => {
      frame = window.requestAnimationFrame(animate)
      const elapsed = now - previousFrame
      if (previousFrame && elapsed < 31) return
      if (previousFrame) time += Math.min(elapsed, 60) / 1000
      previousFrame = now
      if (colorLayer.hasAttribute('data-visible')) paintColor()
      paintStarLayer()
      // Both canvases are ready. Mirrors can sample them at the gradient's
      // own cadence and stay idle when animation is suspended.
      if (colorLayer.hasAttribute('data-visible')) element.dispatchEvent(new Event('glass:frame'))
    }

    const syncMotion = () => {
      if (visible && !document.hidden && !reducedMotion.matches) {
        if (!frame) frame = window.requestAnimationFrame(animate)
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        previousFrame = 0
        if (reducedMotion.matches) paintStarLayer()
      }
    }

    const resize = () => {
      const { clientWidth, clientHeight } = element
      const scale = Math.min(1, 1200 / Math.max(clientWidth, 1))
      element.width = Math.max(1, Math.round(clientWidth * scale))
      element.height = Math.max(1, Math.round(clientHeight * scale))
      if (starContext) {
        starsWidth = Math.max(1, starLayer.clientWidth)
        starsHeight = Math.max(1, starLayer.clientHeight)
        const starScale = Math.min(window.devicePixelRatio || 1, 2, 2400 / starsWidth)
        starLayer.width = Math.max(1, Math.round(starsWidth * starScale))
        starLayer.height = Math.max(1, Math.round(starsHeight * starScale))
        stars = starsForSize(starsWidth, starsHeight)
      }
      paintColor()
      paintStarLayer()
      element.dispatchEvent(new Event('glass:frame'))
    }

    const size = new ResizeObserver(resize)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      syncMotion()
    })
    size.observe(element)
    size.observe(starLayer)
    intersection.observe(starLayer)
    reducedMotion.addEventListener('change', syncMotion)
    document.addEventListener('visibilitychange', syncMotion)
    resize()
    syncMotion()

    return () => {
      window.cancelAnimationFrame(frame)
      dotFrames.delete(starLayer)
      size.disconnect()
      intersection.disconnect()
      reducedMotion.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', syncMotion)
    }
  }, [palette])

  return (
    <div className={styles.gradient} data-case-sky={palette ? '' : undefined} aria-hidden="true">
      <div className={styles.colorLayer} data-visible={showColor || undefined} style={glowColors}>
        <canvas className={styles.canvas} ref={canvas} data-glass-frames="" />
      </div>
      <canvas className={styles.stars} ref={starsCanvas} style={dotGridStyle} data-glass-frames="" />
    </div>
  )
}
