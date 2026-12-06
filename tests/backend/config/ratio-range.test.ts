import { describe, it, expect } from 'vitest';
import { migrateForkRatioTarget, ratioRangeIssue } from '@src/config/ratio-range.js';

describe('ratioRangeIssue', () => {
  it('accepts no goal, a fixed goal and a range', () => {
    expect(ratioRangeIssue({ uploadRatioTarget: -1, maxRatioTarget: -1 })).toBeNull();
    expect(ratioRangeIssue({ uploadRatioTarget: 2, maxRatioTarget: -1 })).toBeNull();
    expect(ratioRangeIssue({ uploadRatioTarget: 2, maxRatioTarget: 2 })).toBeNull();
    expect(ratioRangeIssue({ uploadRatioTarget: 1.2, maxRatioTarget: 3 })).toBeNull();
  });

  it('rejects a max below the min or a max without a min', () => {
    expect(ratioRangeIssue({ uploadRatioTarget: 3, maxRatioTarget: 1 })).not.toBeNull();
    expect(ratioRangeIssue({ uploadRatioTarget: -1, maxRatioTarget: 2 })).not.toBeNull();
  });
});

describe('migrateForkRatioTarget', () => {
  it('renames the fork min ratio target to uploadRatioTarget', () => {
    const raw: Record<string, unknown> = { minRatioTarget: 1, maxRatioTarget: 4 };
    expect(migrateForkRatioTarget(raw)).toBe(true);
    expect(raw).toEqual({ uploadRatioTarget: 1, maxRatioTarget: 4 });
  });

  it('keeps an uploadRatioTarget that is already set', () => {
    const raw: Record<string, unknown> = { uploadRatioTarget: 2, minRatioTarget: 1, maxRatioTarget: 4 };
    expect(migrateForkRatioTarget(raw)).toBe(true);
    expect(raw).toEqual({ uploadRatioTarget: 2, maxRatioTarget: 4 });
  });

  it('leaves a current config untouched', () => {
    const raw: Record<string, unknown> = { uploadRatioTarget: 1, maxRatioTarget: 4 };
    expect(migrateForkRatioTarget(raw)).toBe(false);
    expect(raw).toEqual({ uploadRatioTarget: 1, maxRatioTarget: 4 });
  });
});
