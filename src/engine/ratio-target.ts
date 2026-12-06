import type { RatioRange } from '../config/ratio-range.js';
import type { TorrentSeedState } from '../types/index.js';

export type RatioGoalSource = Pick<TorrentSeedState, 'ratioRoll' | 'ratioTargetOverride'>;

export function isValidRatioOverride(value: number): boolean {
  return Number.isFinite(value) && (value === -1 || value > 0);
}

export function ratioTargetFor(range: RatioRange, seedState: { ratioRoll?: number }): number | null {
  const min = range.uploadRatioTarget;
  if (min <= 0) return null;
  const max = range.maxRatioTarget;
  if (max <= min) return min;
  return min + (seedState.ratioRoll ?? 0) * (max - min);
}

export function resolveRatioTarget(range: RatioRange, goal: RatioGoalSource): number | null {
  if (goal.ratioTargetOverride !== undefined) {
    return goal.ratioTargetOverride > 0 ? goal.ratioTargetOverride : null;
  }
  return ratioTargetFor(range, goal);
}
