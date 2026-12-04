import { isRatioGoalEnabled, type RatioRange } from '../config/ratio-range.js';

export function rollRatio(): number {
  return Math.random();
}

export function resolveRatioTarget(range: RatioRange, roll: number): number | null {
  if (!isRatioGoalEnabled(range)) return null;
  const { minRatioTarget: min, maxRatioTarget: max } = range;
  return min + roll * (max - min);
}
