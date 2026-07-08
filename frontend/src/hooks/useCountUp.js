import { useEffect, useRef, useState } from 'react';

/** Counts from 0 to `end` once the element scrolls into view. */
export default function useCountUp(end, { duration = 1800, suffix = '' } = {}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(`0${suffix}`);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = parseFloat(end) || 0;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(eased * target) + suffix);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            run();
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration, suffix]);

  return [ref, display];
}
