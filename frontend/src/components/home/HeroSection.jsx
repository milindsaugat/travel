import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { home } from '../../data/content';
import { cursorHover } from '../../hooks/useCursor';

const { hero } = home;

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const autoRef = useRef(null);

  const slides = hero.bgImages;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 60, damping: 22 };
  const bgX = useSpring(useTransform(mx, (v) => v * 0.5), spring);
  const bgY = useSpring(useTransform(my, (v) => v * 0.5), spring);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  const goTo = useCallback((idx, dir) => {
    setDirection(dir);
    setSlide(idx);
  }, []);

  const goNext = useCallback(() => {
    goTo((slide + 1) % slides.length, 1);
  }, [slide, slides.length, goTo]);

  const goPrev = useCallback(() => {
    goTo((slide - 1 + slides.length) % slides.length, -1);
  }, [slide, slides.length, goTo]);

  // Auto-advancing hero slider — reset on manual nav
  useEffect(() => {
    if (slides.length < 2) return;
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setDirection(1);
      setSlide((s) => (s + 1) % slides.length);
    }, 5500);
    return () => clearInterval(autoRef.current);
  }, [slide, slides.length]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)').matches;
    if (!desktop) return;
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 40);
      my.set((e.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  // Scroll-linked fade/blur out of hero content
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const onScroll = () => {
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
      el.style.opacity = String(1 - p);
      el.style.transform = `scale(${1 + p * 0.06})`;
      el.style.filter = `blur(${p * 8}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const shapes = hero.floating.enabled
    ? Array.from({ length: hero.floating.count })
    : [];

  // Slide animation variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? '100%' : '-100%',
      scale: 1.08,
    }),
    center: {
      x: 0,
      scale: 1,
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
    },
    exit: (dir) => ({
      x: dir > 0 ? '-40%' : '40%',
      scale: 1.04,
      transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section className={`hero ${loaded ? 'is-loaded' : ''}`} ref={sectionRef}>
      <motion.div className="hero__slider" style={{ x: bgX, y: bgY }}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide}
            className="hero__slide is-active"
            style={{ backgroundImage: `url(${slides[slide]})` }}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          />
        </AnimatePresence>
      </motion.div>
      <div className="hero__overlay" />

      {shapes.map((_, i) => (
        <span
          key={i}
          className={`floating-shape floating-shape--${i % 3}`}
          style={{ opacity: hero.floating.opacity }}
        />
      ))}

      <div className="hero__content container" ref={contentRef}>
        <motion.span
          className="eyebrow hero__eyebrow"
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {hero.eyebrow}
        </motion.span>

        <h1 className="hero__title">
          {hero.headline.map((line, li) => (
            <span className="hero__title-line" key={li}>
              <motion.span
                initial={{ y: '110%' }}
                animate={loaded ? { y: 0 } : {}}
                transition={{ delay: 0.1 + li * 0.12, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__sub lead"
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.7 }}
        >
          {hero.subheadline}
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={loaded ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          <a href={hero.ctaPrimary.url} className="btn btn--primary" {...cursorHover('link')}>
            {hero.ctaPrimary.label}
          </a>
          <a href={hero.ctaSecondary.url} className="btn btn--ghost" {...cursorHover('link')}>
            {hero.ctaSecondary.label}
          </a>
        </motion.div>
      </div>

      {/* Arrow navigation */}
      <button className="hero__arrow hero__arrow--prev" onClick={goPrev} aria-label="Previous slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button className="hero__arrow hero__arrow--next" onClick={goNext} aria-label="Next slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
      </button>

      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === slide ? 'is-active' : ''}`}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i, i > slide ? 1 : -1)}
          />
        ))}
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-line" />
        <span className="hero__scroll-text">SCROLL</span>
      </div>
    </section>
  );
}
