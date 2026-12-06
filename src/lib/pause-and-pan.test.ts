import { describe, expect, it } from 'vitest';
import { pauseAndPan } from './pause-and-pan';

describe('pauseAndPan', () => {
  it('returns null when there is nothing to scroll', () => {
    expect(pauseAndPan(0, 320)).toBeNull();
    expect(pauseAndPan(500, 0)).toBeNull();
  });

  it('starts at the top, ends at the full travel, offsets run 0 to 1', () => {
    const r = pauseAndPan(1000, 320)!;
    expect(r.frames[0]).toMatchObject({ transform: 'translateY(0px)', offset: 0 });
    const last = r.frames[r.frames.length - 1];
    expect(last.offset).toBe(1);
    expect(last.transform).toBe('translateY(-1000px)');
    const offsets = r.frames.map((f) => f.offset);
    expect([...offsets].sort((a, b) => a - b)).toEqual(offsets);
  });

  it('pans no more than 80% of the window per step and holds between steps', () => {
    const r = pauseAndPan(1000, 320)!;
    // 1000 / 256 → 4 steps of 250px; frames: 2 (top) + 4 pans + 3 holds.
    expect(r.frames).toHaveLength(9);
    // A hold is two frames at the same position.
    expect(r.frames[2].transform).toBe('translateY(-250px)');
    expect(r.frames[3].transform).toBe(r.frames[2].transform);
    // Total: 900ms first hold + 4 × (250/260 s) + 3 × 1600ms.
    expect(Math.round(r.ms)).toBe(Math.round(900 + 4 * (250 / 260) * 1000 + 3 * 1600));
  });
});
