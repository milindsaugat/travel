import { useEffect, useRef } from 'react';

/**
 * Lightweight, dependency-free scroll reveal via IntersectionObserver.
 * Adds `is-inview` class to the element (and staggers children marked
 * with [data-reveal-child]) when it enters the viewport.
 * Respects prefers-reduced-motion.
 */
export default function useReveal({ threshold = 0.18, once = true, stagger = 0.07 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = el.querySelectorAll('[data-reveal-child]');
    children.forEach((c, i) => {
      c.style.setProperty('--reveal-delay', `${i * stagger}s`);
    });

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.classList.add('is-inview');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove('is-inview');
          }
        });
      },
      { threshold, rootMargin: '0px 0px -8% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once, stagger]);

  return ref;
}
