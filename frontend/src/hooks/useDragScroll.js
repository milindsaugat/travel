import { useEffect } from 'react';

/** Vanilla drag-to-scroll with inertia for a horizontal strip. */
export default function useDragScroll(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false, startX = 0, scrollLeft = 0, velocity = 0, lastX = 0, frame = null;

    const down = (e) => {
      isDown = true;
      el.classList.add('is-dragging');
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      lastX = e.pageX;
      cancelAnimationFrame(frame);
    };
    const move = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      velocity = e.pageX - lastX;
      lastX = e.pageX;
      el.scrollLeft = scrollLeft - (x - startX) * 1.2;
    };
    const up = () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('is-dragging');
      const glide = () => {
        if (Math.abs(velocity) < 0.5) return;
        velocity *= 0.93;
        el.scrollLeft -= velocity;
        frame = requestAnimationFrame(glide);
      };
      glide();
    };

    el.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move, { passive: false });
    window.addEventListener('mouseup', up);
    return () => {
      el.removeEventListener('mousedown', down);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
