import { describe, it, expect } from 'vitest';
import { computeBleed, mm2 } from './bleed';

describe('computeBleed (print bleed calculator)', () => {
  it('4x6 trim + 0.125 in bleed per side @ 300 DPI => 4.25 x 6.25 in, 107.95 x 158.75 mm, 1275 x 1875 px', () => {
    const r = computeBleed({ trimW: 4, trimH: 6, bleedTop: 0.125, bleedBottom: 0.125, bleedLeft: 0.125, bleedRight: 0.125, dpi: 300 });
    expect(r.overallIn).toEqual({ w: 4.25, h: 6.25 });
    expect(mm2(r.overallMm.w)).toBe(107.95);
    expect(mm2(r.overallMm.h)).toBe(158.75);
    expect(r.overallPx).toEqual({ w: 1275, h: 1875 });
    expect(r.bleedAddedW).toBe(0.25);
    expect(r.bleedAddedH).toBe(0.25);
  });

  it('asymmetric bleed: 4x6 trim + top 0.25 bottom 0.125 left 0.125 right 0.125 @ 300 DPI => 4.25 x 6.375 in', () => {
    const r = computeBleed({ trimW: 4, trimH: 6, bleedTop: 0.25, bleedBottom: 0.125, bleedLeft: 0.125, bleedRight: 0.125, dpi: 300 });
    expect(r.overallIn).toEqual({ w: 4.25, h: 6.375 });
    expect(r.bleedAddedW).toBe(0.25);
    expect(r.bleedAddedH).toBe(0.375);
    expect(r.overallPx).toEqual({ w: 1275, h: 1913 });
  });

  it('zero bleed returns trim size', () => {
    const r = computeBleed({ trimW: 5, trimH: 7, bleedTop: 0, bleedBottom: 0, bleedLeft: 0, bleedRight: 0, dpi: 300 });
    expect(r.overallIn).toEqual({ w: 5, h: 7 });
    expect(r.overallPx).toEqual({ w: 1500, h: 2100 });
  });
});
