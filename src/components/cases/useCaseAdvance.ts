import { useEffect, useRef, useState } from "react";

export function useCaseAdvance(nextHref?: string) {
  const [progress, setProgress] = useState(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    if (!nextHref) return;

    let wheelTravel = 0;
    let lastWheelAt = 0;
    let gestureStartedAt = 0;
    let idleTimer: number | null = null;
    let touchStartY: number | null = null;
    let touchStartedAt = 0;

    const atBottom = () =>
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;

    const clearIdleTimer = () => {
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
    };

    const resetGesture = () => {
      clearIdleTimer();
      wheelTravel = 0;
      lastWheelAt = 0;
      gestureStartedAt = 0;
      touchStartY = null;
      touchStartedAt = 0;
      setProgress(0);
    };

    const scheduleGestureReset = () => {
      clearIdleTimer();
      idleTimer = window.setTimeout(resetGesture, 650);
    };

    const advance = () => {
      if (lockedRef.current) return;
      lockedRef.current = true;
      resetGesture();
      window.location.hash = nextHref;
    };

    const updateWheelProgress = (delta: number, now: number) => {
      if (!gestureStartedAt) gestureStartedAt = now;
      wheelTravel += Math.min(Math.max(delta, 0), 44);

      const distanceProgress = Math.min(wheelTravel / 360, 1);
      const timeProgress = Math.min((now - gestureStartedAt + 80) / 650, 1);
      setProgress(Math.min(distanceProgress, timeProgress));
      scheduleGestureReset();

      if (distanceProgress >= 1 && timeProgress >= 1) advance();
    };

    const onWheel = (event: WheelEvent) => {
      if (lockedRef.current) {
        if (event.deltaY > 0) event.preventDefault();
        return;
      }

      if (event.deltaY <= 0 || !atBottom()) {
        resetGesture();
        return;
      }

      event.preventDefault();
      const now = performance.now();
      if (lastWheelAt && now - lastWheelAt > 650) resetGesture();
      lastWheelAt = now;
      updateWheelProgress(event.deltaY, now);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (!atBottom() || lockedRef.current) {
        touchStartY = null;
        return;
      }

      touchStartY = event.touches[0]?.clientY ?? null;
      touchStartedAt = performance.now();
    };

    const onTouchMove = (event: TouchEvent) => {
      if (lockedRef.current) {
        event.preventDefault();
        return;
      }

      if (touchStartY === null || !atBottom()) return;
      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;

      const distance = touchStartY - currentY;
      if (distance <= 0) return;

      event.preventDefault();
      const now = performance.now();
      const distanceProgress = Math.min(distance / 240, 1);
      const timeProgress = Math.min((now - touchStartedAt + 60) / 420, 1);
      setProgress(Math.min(distanceProgress, timeProgress));

      if (distanceProgress >= 1 && timeProgress >= 1) advance();
    };

    const onTouchEnd = () => {
      if (!lockedRef.current) resetGesture();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!["ArrowDown", "PageDown", " "].includes(event.key)) return;
      if (lockedRef.current) {
        event.preventDefault();
        return;
      }
      if (!atBottom()) return;

      event.preventDefault();
      const now = performance.now();
      if (lastWheelAt && now - lastWheelAt > 650) resetGesture();
      lastWheelAt = now;
      updateWheelProgress(52, now);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearIdleTimer();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
      lockedRef.current = false;
    };
  }, [nextHref]);

  return progress;
}
