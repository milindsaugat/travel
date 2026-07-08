import { useEffect, useRef } from 'react';
import { home, siteConfig } from '../../data/content';
import { waLink } from '../../utils/helpers';
import MagneticButton from '../common/MagneticButton';
import useReveal from '../../hooks/useReveal';
import { cursorHover } from '../../hooks/useCursor';

export default function CTASection() {
  const { cta } = home;
  const canvasRef = useRef(null);
  const ref = useReveal({ stagger: 0.1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!window.matchMedia('(min-width: 900px)').matches) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const color = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-primary').trim() || '#E8873A';

    const particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2 + 1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = color + '66';
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const a = Math.floor((1 - dist / 140) * 42).toString(16).padStart(2, '0');
            ctx.strokeStyle = color + a;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    alert('Thanks! We’ll be in touch soon.');
  };

  return (
    <section className="section section--dark cta reveal" id="cta" ref={ref}>
      <canvas className="cta__canvas" ref={canvasRef} aria-hidden="true" />
      <div className="container cta__inner">
        <span className="eyebrow" data-reveal-child>{cta.eyebrow}</span>
        <h2 className="display cta__title" data-reveal-child>{cta.headline}</h2>
        <p className="lead cta__sub" data-reveal-child>{cta.sub}</p>

        <form className="cta__form" onSubmit={onSubmit} data-reveal-child>
          <input type="email" required placeholder="you@email.com" aria-label="Email" />
          <MagneticButton type="submit" className="btn btn--primary" {...cursorHover('link')}>
            {cta.buttonLabel}
          </MagneticButton>
        </form>

        <div className="cta__or" data-reveal-child><span>or connect directly</span></div>

        <a
          href={waLink(siteConfig.social.whatsapp)}
          className="btn btn--whatsapp cta__wa"
          data-reveal-child
          {...cursorHover('link')}
        >
          Chat on WhatsApp ↗
        </a>
      </div>
    </section>
  );
}
