/* Exact rational / decimal arithmetic using BigInt only.
   Pure functions: no DOM, works in Astro frontmatter (build time) and in the browser.
   Single source of truth for all decimal / ratio values on the Aspect Ratio Calculator page. */

export interface ExactFraction { n: bigint; d: bigint }

export interface DecimalResult {
  text: string;      // plain-text rendering, e.g. "1.(7)" or "0.1234567890123456789012345678901234567890…"
  html: string;      // html rendering with <span class="rep"> for the repeating part
  int: string;       // integer part as string
  prefix: string;    // non-repeating fractional digits
  repeat: string;    // repeating cycle (empty when truncated)
  repeating: boolean;
  truncated: boolean;
}

const DEC_RE = /^\d+(\.\d+)?$/;
const MAX_CHARS = 20;

/** Parse a plain decimal string into an exact fraction (NOT reduced).
    "16.5" -> { n: 165n, d: 10n }. Returns null for empty, 0, negative, scientific notation, or text. */
export function parseExact(str: string): ExactFraction | null {
  const s = str.trim();
  if (!DEC_RE.test(s)) return null;
  if (s.length > MAX_CHARS) return null;
  const [intPart, fracPart = ''] = s.split('.');
  // must be > 0: reject if every digit is zero
  if ((intPart + fracPart).replace(/^0+/, '').length === 0) return null;
  if (fracPart === '') {
    return { n: BigInt(intPart), d: 1n };
  }
  const scale = 10n ** BigInt(fracPart.length);
  return { n: BigInt(intPart + fracPart), d: scale };
}

/** Greatest common divisor for BigInt (Euclid). */
export function gcdBig(a: bigint, b: bigint): bigint {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

/** Reduce an exact fraction. */
export function reduce(f: ExactFraction): ExactFraction {
  const g = gcdBig(f.n, f.d);
  return { n: f.n / g, d: f.d / g };
}

/** Compute the exact reduced integer ratio w : h and the exact divisor.
    w = n1/d1, h = n2/d2  ->  w/h = (n1*d2) : (n2*d1), reduced by gcd.
    divisor = w / rw as an exact fraction.
    16.5 x 9 -> rw=11, rh=6, divisor=1.5 (3/2). */
export function exactRatio(w: ExactFraction, h: ExactFraction): { rw: bigint; rh: bigint; divisor: ExactFraction } {
  const a = w.n * h.d; // n1 * d2
  const b = h.n * w.d; // n2 * d1
  const g = gcdBig(a, b);
  const rw = a / g;
  const rh = b / g;
  // divisor = w / rw = w.n / (w.d * rw)
  const divisor = reduce({ n: w.n, d: w.d * rw });
  return { rw, rh, divisor };
}

/** Convert an exact fraction num/den to a decimal string with repeating-cycle detection.
    Long division with a Map<remainder, index>. BigInt only, no rounding, no toFixed. */
export function fractionToDecimal(num: bigint, den: bigint, maxDigits = 40): DecimalResult {
  const int = num / den;
  let r = num % den;
  const intStr = int.toString();
  if (r === 0n) {
    return { text: intStr, html: intStr, int: intStr, prefix: '', repeat: '', repeating: false, truncated: false };
  }
  const digits: string[] = [];
  const seen = new Map<bigint, number>();
  let cycleStart = -1;
  let truncated = false;
  let terminated = false;
  while (r !== 0n) {
    if (seen.has(r)) {
      cycleStart = seen.get(r)!;
      break;
    }
    if (digits.length >= maxDigits) {
      truncated = true;
      break;
    }
    seen.set(r, digits.length);
    r = r * 10n;
    digits.push((r / den).toString());
    r = r % den;
  }
  if (r === 0n) terminated = true;
  if (truncated) {
    const all = digits.join('');
    const text = `${intStr}.${all}…`;
    return { text, html: text, int: intStr, prefix: all, repeat: '', repeating: true, truncated: true };
  }
  if (terminated) {
    const all = digits.join('');
    const text = `${intStr}.${all}`;
    return { text, html: text, int: intStr, prefix: all, repeat: '', repeating: false, truncated: false };
  }
  const prefix = digits.slice(0, cycleStart).join('');
  const repeat = digits.slice(cycleStart).join('');
  const text = `${intStr}.${prefix}(${repeat})`;
  const html = `${intStr}.${prefix}<span class="rep">${repeat}</span>`;
  return { text, html, int: intStr, prefix, repeat, repeating: true, truncated: false };
}

/** Plain-text rendering of a fraction (for converter hints). */
export function formatMeasure(n: bigint, d: bigint): string {
  return fractionToDecimal(n, d).text;
}

/** Multiply two exact fractions and reduce. */
export function mul(f1: ExactFraction, f2: ExactFraction): ExactFraction {
  return reduce({ n: f1.n * f2.n, d: f1.d * f2.d });
}

/** Divide f1 by f2 and reduce. */
export function div(f1: ExactFraction, f2: ExactFraction): ExactFraction {
  return reduce({ n: f1.n * f2.d, d: f1.d * f2.n });
}
