/* Click-to-copy enhancement for result values on the Tools & Calculators
   pages and the Photo Sizes pages.

   Enhances elements in place (never replaces/re-creates them):
   - adds .copyable-result, role="button", tabindex="0", aria-label, title
   - delegated click + Enter/Space keyboard handling on document
   - navigator.clipboard.writeText with hidden-textarea execCommand fallback
   - shared "Copied ✓" toast (aria-live="polite") + green flash
   - MutationObserver so dynamically re-rendered values stay enhanced

   data-copy-value: if present on an element, its value is copied instead of
   textContent (use where the displayed text includes decoration).
*/

const CLASS = 'copyable-result';
const CLASS_SVG = `${CLASS}--svg`;
const CLASS_COPIED = 'is-copied';
const DATA_ENHANCED = 'data-copy-enhanced';
const DATA_VALUE = 'data-copy-value';
const TOAST_ID = 'copy-results-toast';
const COPY_DIM_BTN = '.copy-dim-btn';
const TOAST_MS = 1200;
const FLASH_MS = 700;

const SELECTORS = [
  // DPI Calculator
  '#result-val',
  '#result-formula',
  '#quality-tag',
  // KDP Cover Calculator
  '#res-spine',
  '#res-width',
  '#res-height',
  '#res-pixels',
  '#diag-back',
  '#diag-spine-box',
  '#diag-front',
  // Aspect Ratio Calculator
  '#output-ratio',
  '#output-decimal',
  '#output-gcd',
  '#ratio-box-label',
  // Print Bleed Calculator
  '#out-overall-in',
  '#out-overall-mm',
  '#out-overall-px',
  '#diag-bleed-text',
  '#diag-trim-text',
  // Compare Sizes
  '#stat-area-a',
  '#stat-px-a',
  '#stat-area-b',
  '#stat-px-b',
  '#stat-diff',
  '#stat-multiplier',
  '#stat-verdict',
  // Pixel Ruler (#hud-x / #hud-y intentionally excluded)
  '#readout-dist',
  '#readout-delta',
  '#readout-area',
  '#readout-angle',
  '#image-dimensions-text',
  // Photo Studio 4x6
  '#meta-resolution',
  '#meta-print-size',
  '#sharpness-status',
  // Photo Studio 5x7
  '#meta-resolution-5x7',
  '#meta-print-size-5x7',
  '#sharpness-status-5x7',
  // Photo Studio 8x10
  '#meta-resolution-8x10',
  '#meta-print-size-8x10',
  '#sharpness-status-8x10',
  // Photo Studio Passport
  '#meta-resolution-passport',
].join(', ');

const PHRASING = /^(span|label|output|em|strong|b|i|code|kbd|samp|sub|sup|small|a|abbr|dfn|time|mark)$/i;

// Layout containers (e.g. the KDP spine diagram box) keep their own display
// context; the hover box wraps the single phrasing child holding the text.
function targetFor(el: Element): Element {
  if (PHRASING.test(el.tagName)) return el;
  if (el.children.length === 1) {
    const child = el.children[0] as Element;
    if (PHRASING.test(child.tagName) && child.textContent.trim() === el.textContent.trim()) {
      return child;
    }
  }
  return el;
}

function getValue(el: Element): string {
  return (el.dataset.copyValue ?? el.textContent ?? '').trim();
}

function enhance(el: Element): void {
  if (el.dataset.copyEnhanced) return;
  const target = targetFor(el);
  if (target.dataset.copyEnhanced) return;
  target.dataset.copyEnhanced = '1';

  const value = getValue(target);
  target.classList.add(CLASS);
  target.setAttribute('role', 'button');
  target.setAttribute('tabindex', '0');
  target.setAttribute('aria-label', `Copy ${value}`);
  target.setAttribute('title', 'Click to copy');

  if (target.namespaceURI === 'http://www.w3.org/2000/svg') {
    target.classList.add(CLASS_SVG);
  }
}

export function enhanceAll(): void {
  document.querySelectorAll(SELECTORS).forEach((el) => enhance(el));
  document.querySelectorAll(`.${CLASS}`).forEach((el) => enhance(el));
}

let toastEl: HTMLElement | null = null;
let hideTimer: ReturnType<typeof setTimeout> | null = null;

function ensureToast(): HTMLElement {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = TOAST_ID;
    toastEl.setAttribute('aria-live', 'polite');
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  return toastEl;
}

function flash(el: Element): void {
  el.classList.add(CLASS_COPIED);
  setTimeout(() => el.classList.remove(CLASS_COPIED), FLASH_MS);
}

function showToast(anchor: Element): void {
  const toast = ensureToast();
  toast.textContent = 'Copied \u2713';
  toast.classList.remove('is-visible');
  if (hideTimer) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }
  // Force a reflow so the opacity/transform transition restarts.
  void toast.offsetHeight;

  const rect = anchor.getBoundingClientRect();
  toast.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - 12))}px`;
  toast.style.top = `${Math.max(8, rect.top - 10)}px`;

  toast.classList.add('is-visible');
  requestAnimationFrame(() => {
    const w = toast.offsetWidth;
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - w - 12);
    toast.style.left = `${left}px`;
  });

  hideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    hideTimer = null;
  }, TOAST_MS);
}

async function copyValue(el: Element): Promise<void> {
  const text = getValue(el);
  if (!text) return;

  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    ok = fallbackCopy(text);
  }
  if (!ok) return;

  flash(el);
  showToast(el);
}

function fallbackCopy(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  ta.style.top = '-9999px';
  ta.setAttribute('readonly', '');
  document.body.appendChild(ta);
  ta.select();
  try {
    ta.setSelectionRange(0, ta.value.length);
  } catch {
    /* selection range not supported; select() is enough */
  }
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

function isCopyDimBtn(target: Element): boolean {
  return target.closest(COPY_DIM_BTN) !== null;
}

function handleCopyClick(e: Event): void {
  const target = e.target as Element | null;
  if (!target || isCopyDimBtn(target)) return;
  const copyable = target.closest(`.${CLASS}`);
  if (!copyable) return;
  copyValue(copyable);
}

function handleCopyKeydown(e: KeyboardEvent): void {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const target = e.target as Element | null;
  if (!target || isCopyDimBtn(target)) return;
  const copyable = target.closest(`.${CLASS}`);
  if (!copyable) return;
  if (e.key === ' ') e.preventDefault();
  copyValue(copyable);
}

function init(): void {
  enhanceAll();
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== 1) continue;
        const el = node as Element;
        if (
          el.matches(SELECTORS) ||
          el.classList.contains(CLASS) ||
          el.querySelector(SELECTORS) !== null ||
          el.querySelector(`.${CLASS}`) !== null
        ) {
          enhanceAll();
        }
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

document.addEventListener('click', handleCopyClick);
document.addEventListener('keydown', handleCopyKeydown);
