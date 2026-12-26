/**
 * Live sources: canvas and video elements whose frames are fed to the worker as they change.
 *
 * Each source owns one bitmap id. A new frame is uploaded under the same id, which the worker
 * writes in place when the size is unchanged (no item update, no repack); a size change
 * recaptures the element so its item's source rect follows. Videos are sampled with
 * `requestVideoFrameCallback` (or every animation frame while playing where that is missing);
 * canvases every animation frame while they are on screen. A frame is only grabbed when the
 * previous one has landed and the element is actually captured.
 */

import { dotFrames } from "../core/dot-frame";
import type { BitmapStore } from "./bitmaps";
import { bitmapOf, canvasReadable, videoReadable } from "./media";
import type { Resource } from "./types";

// Hand off a decoded frame without synchronously reading its pixels back
// on the page. Keep alpha video and older browsers on the canvas path.
async function captureFrame(element: HTMLVideoElement | HTMLCanvasElement, width: number, height: number) {
  if (element instanceof HTMLCanvasElement) {
    const frame = dotFrames.get(element);
    if (frame && frame.width === width && frame.height === height) return frame;
  }
  if (element instanceof HTMLVideoElement && element.hasAttribute("data-glass-opaque") &&
      typeof VideoFrame === "function") {
    try {
      const frame = new VideoFrame(element, { displayWidth: width, displayHeight: height });
      if (frame.displayWidth === width && frame.displayHeight === height) return frame;
      frame.close();
    } catch {
      // Some engines expose VideoFrame but reject individual video formats.
    }
  }
  return bitmapOf(element, width, height);
}

interface Binding {
  readonly element: HTMLCanvasElement | HTMLVideoElement;
  readonly resource: Resource;
  /** Bitmap size the capture wants, from the element's size on screen. */
  size: { width: number; height: number } | null;
  busy: boolean;
  resume(): void;
  stop(): void;
}

export class Sources {
  private readonly bindings = new Map<Element, Binding>();
  private next = 1;

  private readonly store: BitmapStore;
  private readonly onFrame: () => void;
  private readonly invalidate: (element: Element) => void;
  private readonly visible: (element: Element) => boolean;
  constructor(
    store: BitmapStore,
    onFrame: () => void,
    invalidate: (element: Element) => void,
    visible: (element: Element) => boolean,
  ) {
    this.visible = visible;
    this.store = store;
    this.onFrame = onFrame;
    this.invalidate = invalidate;
  }

  /** The live resource of an element, telling the source what size to grab at. */
  resourceOf(element: Element, size: { width: number; height: number } | null): Resource | null {
    const binding = this.bindings.get(element);
    if (!binding) return null;
    if (size) binding.size = size;
    binding.resume();
    return binding.resource;
  }

  add(element: HTMLCanvasElement | HTMLVideoElement): () => void {
    const existing = this.bindings.get(element);
    if (existing) return () => this.remove(element, existing);
    const resource = this.store.owned(`source|${this.next++}`);
    let stopped = false;
    const cleanups: (() => void)[] = [];
    const binding: Binding = {
      element,
      resource,
      size: null,
      busy: false,
      resume: () => {},
      stop: () => {
        stopped = true;
        for (const cleanup of cleanups) cleanup();
      },
    };
    this.bindings.set(element, binding);

    const grab = () => {
      if (stopped || binding.busy || !binding.size) return;
      // Only once the element is drawn somewhere (or is waiting for its first frame).
      if (resource.state === "ready" && resource.refs === 0) return;
      const video = element instanceof HTMLVideoElement ? element : null;
      const natural = video
        ? { width: video.videoWidth, height: video.videoHeight }
        : { width: element.width, height: element.height };
      if (!(natural.width > 0 && natural.height > 0)) return;
      if (
        video
          ? !videoReadable(video) || video.readyState < 2
          : !canvasReadable(element as HTMLCanvasElement)
      )
        return;
      const size = binding.size;
      binding.busy = true;
      captureFrame(element, size.width, size.height).then(
        (image) => {
          binding.busy = false;
          if (!image) return;
          if (stopped) {
            image.close?.();
            return;
          }
          const { width, height } = resource;
          const first = resource.state !== "ready";
          this.store.replace(resource, image);
          if (first || width !== resource.width || height !== resource.height) this.invalidate(element);
          this.onFrame();
        },
        () => {
          binding.busy = false;
        },
      );
    };

    // Retain a still for first display, pause and seek. Only upload new
    // animation frames while they can actually land under a surface.
    const liveFrame = () => {
      if (resource.state !== "ready" || this.visible(element)) grab();
    };
    if (element instanceof HTMLVideoElement) {
      if (typeof element.requestVideoFrameCallback === "function") {
        let handle = 0;
        const loop = () => {
          if (stopped) return;
          handle = element.requestVideoFrameCallback(loop);
          liveFrame();
        };
        handle = element.requestVideoFrameCallback(loop);
        cleanups.push(() => element.cancelVideoFrameCallback(handle));
      } else {
        let frame = 0;
        const loop = () => {
          frame = 0;
          if (stopped || element.paused || element.ended) return;
          if (resource.state === "ready" && resource.refs === 0) return;
          liveFrame();
          frame = requestAnimationFrame(loop);
        };
        const start = () => {
          if (!stopped && !frame && !element.paused && !element.ended)
            frame = requestAnimationFrame(loop);
        };
        binding.resume = start;
        element.addEventListener("play", start);
        cleanups.push(() => {
          element.removeEventListener("play", start);
          cancelAnimationFrame(frame);
        });
        start();
      }
      // Paused videos still change frame when seeked or loaded.
      const once = () => binding.size ? grab() : this.invalidate(element);
      element.addEventListener("pause", once);
      element.addEventListener("seeked", once);
      element.addEventListener("loadeddata", once);
      cleanups.push(() => {
        element.removeEventListener("pause", once);
        element.removeEventListener("seeked", once);
        element.removeEventListener("loadeddata", once);
      });
    } else if (element.hasAttribute("data-glass-frames")) {
      // The sky already has its own visibility and animation clock.
      element.addEventListener("glass:frame", liveFrame);
      cleanups.push(() => element.removeEventListener("glass:frame", liveFrame));
    } else {
      let frame = 0;
      let visible = true;
      const loop = () => {
        frame = 0;
        if (stopped || !visible) return;
        if (resource.state === "ready" && resource.refs === 0) return;
        liveFrame();
        frame = requestAnimationFrame(loop);
      };
      binding.resume = () => {
        if (!stopped && visible && !frame) frame = requestAnimationFrame(loop);
      };
      const observer =
        typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver((entries) => {
              visible = entries.some((entry) => entry.isIntersecting);
              if (visible && !frame && (resource.state !== "ready" || resource.refs > 0))
                frame = requestAnimationFrame(loop);
            })
          : null;
      observer?.observe(element);
      cleanups.push(() => {
        observer?.disconnect();
        cancelAnimationFrame(frame);
      });
      frame = requestAnimationFrame(loop);
    }
    // Wait for the first layout pass, otherwise a newly decoded video is
    // uploaded at native resolution just before its actual size is known.
    const resume = binding.resume;
    binding.resume = () => {
      if (resource.state !== "ready") grab();
      resume();
    };
    this.invalidate(element);
    return () => this.remove(element, binding);
  }

  private remove(element: Element, binding: Binding): void {
    if (this.bindings.get(element) !== binding) return;
    binding.stop();
    this.bindings.delete(element);
    this.store.drop(binding.resource);
    // Back to a still frame.
    this.invalidate(element);
  }

  dispose(): void {
    for (const binding of this.bindings.values()) binding.stop();
    this.bindings.clear();
  }
}
