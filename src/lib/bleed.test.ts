import { describe, it, expect } from 'vitest';
import { computeBleed, mm2 } from './bleed';

describe('computeBleed (print bleed calculator)', () => {
  it('4x6 trim + 0.125 in bleed per side @ 300 DPI => 4.25 x 6.25 in, 107.95 x 158.75 mm, 1275 x 1875 px', () => {
    const r = computeBleed({ trimW: 4, trimH: 6, bleedSide: 0.125, dpi: 300 });
    expect(r.overallIn).toEqual({ w: 4.25, h: 6.25 });
    expect(mm2(r.overallMm.w)).toBe(107.95);
    expect(mm2(r.overallMm.h)).toBe(158.75);
    expect(r.overallPx).toEqual({ w: 1275, h: 1875 });
  });
});
