import { useRef } from 'react';
import { home } from '../../data/content';
import useDragScroll from '../../hooks/useDragScroll';
import { cursorHover } from '../../hooks/useCursor';

export default function TestimonialsSection() {
  const { testimonials } = home;
  const stripRef = useRef(null);
  useDragScroll(stripRef);

  return (
    <section className="section section--dark testi">
      <div className="container section-head testi__head text-center mx-auto">
        <span className="eyebrow">{testimonials.eyebrow}</span>
        <h2 className="h1">{testimonials.title}</h2>
        <span className="testi__hint">← drag to explore →</span>
      </div>

      <div className="testi__strip" ref={stripRef} {...cursorHover('drag')}>
        {testimonials.list.map((t, i) => (
          <article className="testi-card" key={i}>
            <span className="testi-card__quote-mark">“</span>
            <p className="testi-card__quote">{t.quote}</p>
            <span className="testi-card__divider" />
            <div className="testi-card__author">
              <img src={t.photo} alt={t.name} loading="lazy" />
              <div>
                <span className="testi-card__name">{t.name}</span>
                <span className="testi-card__country">{t.country}</span>
                <span className="testi-card__guide">Guide: {t.guide}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
