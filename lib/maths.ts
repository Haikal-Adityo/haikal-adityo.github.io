export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Slow start, slow end, for a value from 0 to 1. */
export const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * How far to move towards a target this frame. `rate` is the share per frame
 * at 60 frames a second, so faster screens do not move faster.
 */
export const follow = (rate: number, elapsed: number) => 1 - (1 - rate) ** (elapsed / (1000 / 60));
