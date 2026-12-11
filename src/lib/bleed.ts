const MM_PER_INCH = 25.4;

export interface BleedInputs {
  trimW: number;
  trimH: number;
  bleedSide: number;
  dpi?: number;
}

export interface BleedDim { w: number; h: number }

export interface BleedResult {
  overallIn: BleedDim;
  overallMm: BleedDim;
  overallPx: BleedDim;
  mmPerInch: number;
}

/** Compute print-bleed canvas dimensions.
    Pure function: no DOM, safe in Astro frontmatter and browser. */
export function computeBleed(inputs: BleedInputs): BleedResult {
  const { trimW, trimH, bleedSide, dpi = 300 } = inputs;
  const totalW = trimW + bleedSide * 2;
  const totalH = trimH + bleedSide * 2;
  return {
    overallIn: { w: totalW, h: totalH },
    overallMm: { w: totalW * MM_PER_INCH, h: totalH * MM_PER_INCH },
    overallPx: { w: Math.round(totalW * dpi), h: Math.round(totalH * dpi) },
    mmPerInch: MM_PER_INCH,
  };
}

export function mm2(value: number): number {
  return Math.round(value * 100) / 100;
}
