import { useRef, type PointerEvent } from 'react';

/** Least sideways travel, in px, that counts as a swipe. */
const MIN_SWIPE = 40;

/**
 * Sideways swipe handlers for a card (feedback 2026-12-05: on phones people
 * swiped the "What's included" card and nothing happened). Left = next,
 * right = previous. A gesture that moves more up/down than sideways is left
 * alone, so the page still scrolls; pair it with `touch-action: pan-y` on the
 * element so the browser hands sideways moves to us.
 */
export function useSwipe(onNext: () => void, onPrev: () => void) {
  const start = useRef<{ x: number; y: number } | null>(null);

  return {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < MIN_SWIPE || Math.abs(dx) < Math.abs(dy)) return;
      if (dx < 0) onNext();
      else onPrev();
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}
