import { animate } from 'framer-motion';

/**
 * Smoothly scroll window to a vertical pixel offset using Framer Motion's animate engine.
 * Respects user's reduced-motion preference.
 */
export function smoothScrollTo(targetY) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clampedTarget = Math.max(0, Math.round(targetY));

  if (prefersReduced) {
    window.scrollTo(0, clampedTarget);
    return;
  }

  const currentY = window.scrollY || window.pageYOffset || 0;
  animate(currentY, clampedTarget, {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
    onUpdate: (latest) => window.scrollTo(0, latest),
  });
}

/**
 * Smoothly scroll to a DOM element by its id, accounting for sticky mobile header offset.
 */
export function smoothScrollToId(id) {
  if (!id || id === 'top') {
    smoothScrollTo(0);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const offset = window.innerWidth <= 960 ? 74 : 24;
  const rect = el.getBoundingClientRect();
  const targetY = (window.scrollY || window.pageYOffset || 0) + rect.top - offset;
  smoothScrollTo(targetY);
}
