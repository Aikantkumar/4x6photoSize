import re, sys
from pathlib import Path

DRY = "--dry-run" in sys.argv
SRC = Path("src")
if not SRC.is_dir():
    sys.exit("Run this from the project root (the folder that contains ./src).")

changed, problems = [], []

def write(path, text, orig):
    if text != orig:
        changed.append(str(path))
        if not DRY:
            path.write_text(text, encoding="utf-8")

# ------------------------------------------------------------------ 1. CSS
css_path = SRC / "styles/global.css"
CSS_MARK = "/* === studio-scroll-fullscreen === */"
CSS = CSS_MARK + """
:root { --studio-top: calc(4.5rem + 1px + 1rem); } /* site header (h-18) + gap */

.studio-col {
  scrollbar-width: thin;
  scrollbar-color: #494949 #181818;
}
.studio-col::-webkit-scrollbar { width: 8px; }
.studio-col::-webkit-scrollbar-track { background: #181818; }
.studio-col::-webkit-scrollbar-thumb { background: #494949; }
.studio-col::-webkit-scrollbar-thumb:hover { background: #FFC000; }

/* Desktop: two independent scroll panes, each as tall as the visible screen */
@media (min-width: 1024px) {
  .studio-shell { align-items: start; }
  .studio-col {
    max-height: calc(100vh - var(--studio-top) - 1rem);
    overflow-y: auto;
    overflow-x: hidden;
    padding-right: 0.5rem;
  }
}

/* Full screen (native Fullscreen API, or CSS fallback on iOS Safari) */
.studio-shell.studio-fs {
  background: #000;
  padding: 1rem;
  width: 100vw;
  height: 100vh;
  box-sizing: border-box;
  overflow-y: auto;          /* mobile: whole shell scrolls */
  overscroll-behavior: contain;
}
.studio-shell.studio-fs-fallback {
  position: fixed;
  inset: 0;
  z-index: 9999;
}
@media (min-width: 1024px) {
  .studio-shell.studio-fs { overflow: hidden; align-items: stretch; }
  .studio-shell.studio-fs .studio-col {
    height: calc(100vh - 2rem);
    max-height: calc(100vh - 2rem);
    overflow-y: auto;
    overscroll-behavior: contain;  /* each pane scrolls on its own */
  }
}
"""
if css_path.exists():
    t = css_path.read_text(encoding="utf-8")
    if CSS_MARK not in t:
        write(css_path, t.rstrip() + "\n\n" + CSS, t)
else:
    problems.append("src/styles/global.css not found")

# ------------------------------------------------------------------ 2. JS
js_path = SRC / "scripts/studio-layout.js"
JS = """// Full-screen toggle for the photo studios (works with [data-studio-shell]).
function initStudioFullscreen() {
  document.querySelectorAll('[data-studio-shell]').forEach((shell) => {
    const btn = shell.querySelector('[data-studio-fs-toggle]');
    if (!btn || btn.dataset.bound) return;
    btn.dataset.bound = '1';
    const label = btn.querySelector('[data-fs-label]');
    const nativeReq = shell.requestFullscreen || shell.webkitRequestFullscreen;
    let fallback = false;

    const nativeEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const isFs = () => nativeEl() === shell || fallback;

    function sync() {
      const on = isFs();
      shell.classList.toggle('studio-fs', on);
      shell.classList.toggle('studio-fs-fallback', fallback);
      document.documentElement.style.overflow = fallback ? 'hidden' : '';
      if (label) label.textContent = on ? 'EXIT FULL SCREEN' : 'FULL SCREEN';
      btn.setAttribute('aria-pressed', String(on));
      window.dispatchEvent(new Event('resize'));
    }

    async function enter() {
      if (nativeReq) {
        try { await nativeReq.call(shell); return; } catch (e) { /* fall through */ }
      }
      fallback = true;
      sync();
    }
    function exit() {
      if (fallback) { fallback = false; sync(); return; }
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    }

    btn.addEventListener('click', () => (isFs() ? exit() : enter()));
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('webkitfullscreenchange', sync);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fallback) exit();
    });
  });
}
initStudioFullscreen();
"""
if not js_path.exists() or js_path.read_text(encoding="utf-8") != JS:
    changed.append(str(js_path))
    if not DRY:
        js_path.parent.mkdir(parents=True, exist_ok=True)
        js_path.write_text(JS, encoding="utf-8")

# ------------------------------------------------------- 3. load JS in layout
lay = SRC / "layouts/Layout.astro"
t = lay.read_text(encoding="utf-8")
if "studio-layout.js" not in t:
    if "</body>" in t:
        new = t.replace("</body>", "    <script>\n      import '../scripts/studio-layout.js';\n    </script>\n  </body>", 1)
        write(lay, new, t)
    else:
        problems.append("Layout.astro: </body> not found")

# --------------------------------------------------- 4. studio components
BUTTON = """
          <!-- Full Screen toggle (top of the print preview canvas) -->
          <div class="sticky top-0 z-10 flex justify-end bg-[#181818] pb-3">
            <button
              type="button"
              data-studio-fs-toggle
              aria-pressed="false"
              title="Toggle full screen (Esc to exit)"
              class="inline-flex items-center gap-2 px-3 py-1.5 bg-[#202020] hover:bg-[#313131] border border-[#313131] hover:border-[#FFC000] text-[11px] font-mono font-bold uppercase tracking-wider text-white transition-colors"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="square" stroke-width="2" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
              </svg>
              <span data-fs-label>FULL SCREEN</span>
            </button>
          </div>
"""
for name in ["PhotoStudio4x6", "PhotoStudio5x7", "PhotoStudio8x10", "PhotoStudioPassport"]:
    p = SRC / f"components/{name}.astro"
    if not p.exists():
        problems.append(f"{name}.astro not found"); continue
    t = orig = p.read_text(encoding="utf-8")

    def sub(old, new, label):
        global t
        if new in t:
            return
        if old not in t:
            problems.append(f"{name}: {label} not found"); return
        t = t.replace(old, new, 1)

    sub('<div class="grid grid-cols-1 lg:grid-cols-12 gap-8">',
        '<div class="studio-shell grid grid-cols-1 lg:grid-cols-12 gap-8" data-studio-shell>', "grid wrapper")
    sub('<div class="lg:col-span-5 space-y-6">',
        '<div class="studio-col studio-left lg:col-span-5 space-y-6">', "left column")
    sub('<div class="lg:col-span-7 space-y-6">',
        '<div class="studio-col studio-right lg:col-span-7 space-y-6">', "right column")

    if "data-studio-fs-toggle" not in t:
        pat = re.compile(r'(<!-- Live Preview Canvas Box -->\s*<div class="bg-\[#181818\] border border-\[#202020\] p-6 relative">)')
        if pat.search(t):
            t = pat.sub(lambda m: m.group(1) + "\n" + BUTTON.rstrip("\n"), t, count=1)
        else:
            problems.append(f"{name}: canvas box not found")
    write(p, t, orig)

print(("DRY RUN - " if DRY else "") + f"{len(changed)} file(s) changed:")
for c in changed: print("  *", c)
if problems:
    print("\nWARNINGS (check manually):")
    for x in problems: print("  !", x)
else:
    print("\nAll patterns matched.")
