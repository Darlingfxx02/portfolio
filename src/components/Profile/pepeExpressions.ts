const cycleDuration = 16_000

const expressions = [
  { at: 0, transition: 0, mouth: 0, smirk: 0 },
  { at: 850, transition: 650, mouth: 0.9, smirk: 0 },
  { at: 2800, transition: 450, mouth: 0.04, smirk: 0 },
  { at: 5100, transition: 580, mouth: 0.94, smirk: 1 },
  { at: 7500, transition: 620, mouth: 0.9, smirk: 0 },
  { at: 9700, transition: 480, mouth: 0.12, smirk: 0.23 },
  { at: 12400, transition: 630, mouth: 0.92, smirk: 0 },
  { at: 15000, transition: 660, mouth: 0, smirk: 0 },
]

const blinks = [1280, 4240, 7090, 10540, 10815, 13850]
const blinkClose = 65
const blinkHold = 30
const blinkOpen = 115

function ease(progress: number) {
  return progress * progress * (3 - 2 * progress)
}

function expressionAt(time: number) {
  let previous = expressions[0]
  for (let index = 1; index < expressions.length; index++) {
    const expression = expressions[index]
    const { at, transition, mouth, smirk } = expression
    if (time < at) return { mouth: previous.mouth, smirk: previous.smirk, wait: at - time }
    if (time < at + transition) {
      const weight = ease((time - at) / transition)
      return {
        mouth: previous.mouth + (mouth - previous.mouth) * weight,
        smirk: previous.smirk + (smirk - previous.smirk) * weight,
        wait: 0,
      }
    }
    previous = expression
  }
  return { mouth: previous.mouth, smirk: previous.smirk, wait: cycleDuration - time + expressions[1].at }
}

function blinkAt(time: number) {
  for (const at of blinks) {
    const age = time - at
    if (age < 0) return { blink: 0, wait: -age }
    if (age < blinkClose) return { blink: ease(age / blinkClose), wait: 0 }
    const reopening = age - blinkClose - blinkHold
    if (reopening < blinkOpen) {
      return { blink: ease(1 - Math.max(0, reopening) / blinkOpen), wait: 0 }
    }
  }
  return { blink: 0, wait: cycleDuration - time + blinks[0] }
}

export function pepeExpressionAt(elapsed: number) {
  const time = elapsed % cycleDuration
  const { mouth, smirk, wait: expressionWait } = expressionAt(time)
  const { blink, wait: blinkWait } = blinkAt(time)
  return { blink, mouth, smirk, wait: Math.min(expressionWait, blinkWait) }
}
