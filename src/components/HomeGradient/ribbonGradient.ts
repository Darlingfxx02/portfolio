const INITIAL_TIME = 1.15
const RIBBON_SPEED = 0.25

export type RibbonPalette = readonly [string, string, string, string]

type Ribbon = {
  center: number
  amplitude: number
  thickness: number
  slope: number
  phase: number
  speed: number
  stops: readonly [position: number, channels: string, alpha: number][]
}

const ribbons: Ribbon[] = [
  {
    center: 0.24, amplitude: 0.23, thickness: 0.56, slope: -0.08,
    phase: 0.4, speed: 0.72,
    stops: [
      [0, '220 231 49', 0.56],
      [0.38, '63 205 67', 0.65],
      [0.69, '4 164 138', 0.56],
      [1, '0 126 222', 0.58],
    ],
  },
  {
    center: 0.42, amplitude: 0.19, thickness: 0.30, slope: -0.25,
    phase: 2.1, speed: -0.92,
    stops: [
      [0, '70 202 77', 0.04],
      [0.28, '164 222 53', 0.52],
      [0.57, '17 199 110', 0.76],
      [1, '14 185 212', 0.08],
    ],
  },
  {
    center: 0.27, amplitude: 0.25, thickness: 0.21, slope: 0.31,
    phase: 3.7, speed: 1.08,
    stops: [
      [0, '187 231 44', 0.24],
      [0.32, '29 216 114', 0.08],
      [0.62, '18 206 190', 0.70],
      [1, '31 170 236', 0.76],
    ],
  },
  {
    center: 0.15, amplitude: 0.26, thickness: 0.11, slope: 0.13,
    phase: 5.1, speed: -1.04,
    stops: [
      [0, '229 235 63', 0.28],
      [0.3, '211 241 66', 0.52],
      [0.65, '59 224 141', 0.12],
      [1, '23 177 235', 0.03],
    ],
  },
]

function fillRibbon(context: CanvasRenderingContext2D, ribbon: Ribbon, time: number, palette?: RibbonPalette) {
  const phase = ribbon.phase + time * ribbon.speed
  const steps = 52
  const top: number[] = []
  const bottom: number[] = []
  for (let step = 0; step <= steps; step++) {
    const x = step / steps * 1.2 - 0.1
    const center = ribbon.center + ribbon.slope * x
      + ribbon.amplitude * Math.sin(x * 5.7 + phase)
      + ribbon.amplitude * 0.38 * Math.sin(x * 13.2 - phase * 0.75)
    const width = ribbon.thickness * (0.34 + 0.18 * Math.sin(x * 8 + phase * 1.2))
    top.push(center - width)
    bottom.push(center + width)
  }

  const gradient = context.createLinearGradient(-0.05, 0.05, 1.02, 0.68)
  for (const [index, [offset, channels, alpha]] of ribbon.stops.entries()) {
    gradient.addColorStop(offset, `rgb(${palette?.[index] ?? channels} / ${alpha})`)
  }
  context.fillStyle = gradient

  // Both edges bend and change width independently of the color stops.
  context.beginPath()
  context.moveTo(-0.1, top[0])
  for (let step = 1; step <= steps; step++) {
    context.lineTo(step / steps * 1.2 - 0.1, top[step])
  }
  for (let step = steps; step >= 0; step--) {
    context.lineTo(step / steps * 1.2 - 0.1, bottom[step])
  }
  context.closePath()
  context.fill()
}

export function paintRibbonGradient(context: CanvasRenderingContext2D, seconds: number, palette?: RibbonPalette) {
  const time = INITIAL_TIME + seconds * RIBBON_SPEED
  for (const ribbon of ribbons) fillRibbon(context, ribbon, time, palette)
}
