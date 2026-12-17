export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
