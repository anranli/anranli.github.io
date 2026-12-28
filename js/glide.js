// Calm in-page jumps, shared by the home and All Talks pages.
// Near targets glide slowly. Far ones cross-fade instead of racing past everything.

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// glide(target, change) scrolls to `target`. If `change` is given, it runs while the
// page is covered, so content can be shown or hidden without a visible jump.
const glide = (() => {
  const GLIDE_MS = 1100;
  const FADE_IN_MS = 340; // Slightly longer than the .veil.up transition
  const FADE_OUT_DELAY_MS = 90;
  const TRANSPARENT = 'rgba(0, 0, 0, 0)';

  const veil = document.createElement('div');
  veil.className = 'veil';
  document.body.append(veil);

  // Each glide gets a number. Raising it stops the one in progress.
  let currentRun = 0;
  for (const type of ['wheel', 'touchstart', 'keydown']) {
    addEventListener(type, () => currentRun++, { passive: true });
  }

  const scrollTargetFor = (element) => {
    const page = document.documentElement;
    const padding = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
    const top = element.getBoundingClientRect().top + scrollY - padding - margin;
    return Math.max(0, Math.min(top, page.scrollHeight - innerHeight));
  };

  const backgroundBehind = (element) => {
    for (let node = element; node; node = node.parentElement) {
      const color = getComputedStyle(node).backgroundColor;
      if (color && color !== TRANSPARENT) return color;
    }
    return '#fff';
  };

  const easeInOutCubic = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);

  const scrollSmoothly = (from, distance, run) => {
    const start = performance.now();
    const step = (now) => {
      if (run !== currentRun) return;
      const progress = Math.min(1, (now - start) / GLIDE_MS);
      scrollTo(0, from + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const crossFade = (target, change) => {
    veil.style.background = backgroundBehind(target);
    veil.classList.add('up');
    setTimeout(() => {
      change?.();
      scrollTo(0, scrollTargetFor(target));
      setTimeout(() => veil.classList.remove('up'), FADE_OUT_DELAY_MS);
    }, FADE_IN_MS);
  };

  return (target, change) => {
    const run = ++currentRun;
    if (prefersReducedMotion()) {
      change?.();
      scrollTo(0, scrollTargetFor(target));
      return;
    }
    const distance = scrollTargetFor(target) - scrollY;
    if (change || Math.abs(distance) > innerHeight * 1.1) crossFade(target, change);
    else scrollSmoothly(scrollY, distance, run);
  };
})();

// Use glide for every link to a section on the same page.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  try {
    history.pushState(null, '', link.hash);
  } catch {
    // Some embedded previews block history changes. The jump still works.
  }
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  glide(target);
});
