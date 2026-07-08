import { home } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import { cursorHover } from '../../hooks/useCursor';

export default function StoriesSection() {
  const { stories } = home;
  const ref = useReveal({ stagger: 0.1 });

  return (
    <section className="section section--muted stories reveal" id="stories" ref={ref}>
      <div className="container">
        <div className="stories__head">
          <div className="section-head">
            <span className="eyebrow" data-reveal-child>{stories.eyebrow}</span>
            <h2 className="h1" data-reveal-child>{stories.title}</h2>
          </div>
          <a href="#stories" className="link-arrow" data-reveal-child {...cursorHover('link')}>
            View All Stories →
          </a>
        </div>

        <div className="stories__grid">
          {stories.list.map((s, i) => (
            <article className="story-card" data-reveal-child key={i} {...cursorHover('link')}>
              <div className="story-card__thumb">
                <img src={s.thumb} alt={s.title} loading="lazy" />
              </div>
              <span className="story-card__cat" style={{ '--accent': s.accent }}>{s.category}</span>
              <h3 className="story-card__title">{s.title}</h3>
              <p className="story-card__excerpt">{s.excerpt}</p>
              <div className="story-card__meta">
                <span>{s.author}</span>
                <span>·</span>
                <span>{s.date}</span>
                <span>·</span>
                <span>{s.read} min read</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
