// Full-screen toggle for the photo studios (works with [data-studio-shell]).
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
