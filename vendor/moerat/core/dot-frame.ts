/** A procedural canvas can send its circles instead of copying a large
 * transparent bitmap from the GPU to the worker on every animation tick. */
export interface DotFrame {
  width: number;
  height: number;
  cssWidth: number;
  cssHeight: number;
  dots: [x: number, y: number, radius: number, alpha: number][];
  close?: never;
}

export const dotFrames = new WeakMap<HTMLCanvasElement, DotFrame>();

export function drawDots(
  context: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  frame: DotFrame,
) {
  context.setTransform(frame.width / frame.cssWidth, 0, 0, frame.height / frame.cssHeight, 0, 0);
  context.clearRect(0, 0, frame.cssWidth, frame.cssHeight);
  context.fillStyle = "#fff";
  for (const [x, y, radius, alpha] of frame.dots) {
    context.globalAlpha = alpha;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}
