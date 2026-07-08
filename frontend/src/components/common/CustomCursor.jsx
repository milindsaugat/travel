import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { cursorStore } from '../../hooks/useCursor';

const LABELS = { explore: 'Explore', drag: 'Drag', meet: 'Meet' };

const SIZES = {
  default: 12,
  link: 44,
  explore: 64,
  drag: 64,
  meet: 56,
};

export default function CustomCursor() {
  const [state, setState] = useState('default');
  const [enabled, setEnabled] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 400, damping: 40, mass: 0.4 });
  const y = useSpring(my, { stiffness: 400, damping: 40, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;
    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    const unsub = cursorStore.subscribe(setState);

    return () => {
      window.removeEventListener('mousemove', move);
      document.body.classList.remove('has-custom-cursor');
      unsub();
    };
  }, [mx, my]);

  if (!enabled) return null;

  const size = SIZES[state] ?? 12;
  const filled = state === 'default' || state === 'explore' || state === 'meet' || state === 'drag';

  return (
    <motion.div
      className="custom-cursor"
      data-state={state}
      style={{ x, y }}
      animate={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        backgroundColor: filled ? 'var(--color-primary)' : 'transparent',
        border: state === 'link' ? '1.5px solid var(--color-primary)' : '0px solid transparent',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    >
      <span className="custom-cursor__label">{LABELS[state] || ''}</span>
    </motion.div>
  );
}
