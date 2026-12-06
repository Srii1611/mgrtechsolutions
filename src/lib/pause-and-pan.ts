/** Touch-path pacing: pan speed in px/sec, and how long each stop holds. */
const PAN_SPEED = 260;
const HOLD_MS = 1600;
const FIRST_HOLD_MS = 900;

/**
 * Keyframes that move `travel` px in steps of about 80% of the window, with a
 * hold at each stop. Offsets are fractions of the total time, which is what
 * the Web Animations API expects. Null when there is nothing to scroll.
 */
export function pauseAndPan(travel: number, windowH: number) {
  if (travel <= 1 || windowH <= 0) return null;
  const stepPx = Math.max(1, windowH * 0.8);
  const steps = Math.ceil(travel / stepPx);
  const each = travel / steps;
  const panMs = (each / PAN_SPEED) * 1000;

  // Build in absolute time first: hold at the top, then (pan, hold) per step.
  const points: { t: number; y: number }[] = [{ t: 0, y: 0 }, { t: FIRST_HOLD_MS, y: 0 }];
  let t = FIRST_HOLD_MS;
  for (let i = 1; i <= steps; i++) {
    t += panMs;
    points.push({ t, y: -each * i });
    if (i < steps) {
      t += HOLD_MS;
      points.push({ t, y: -each * i });
    }
  }
  return {
    ms: t,
    frames: points.map((p) => ({
      transform: `translateY(${p.y}px)`,
      offset: p.t / t,
      easing: 'ease-in-out',
    })),
  };
}
