import { useRef, useEffect, useState } from 'react';
import { home } from '../../data/content';
import { cursorHover } from '../../hooks/useCursor';

export default function GuidesSection() {
  const { guides } = home;
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // We triple the list so the track is wide enough for seamless looping
  const tripled = [...guides.list, ...guides.list, ...guides.list];

  // CSS animation handles the scrolling, but we pause on hover
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // Set animation duration based on number of cards
    const totalCards = guides.list.length;
    track.style.setProperty('--scroll-duration', `${totalCards * 4}s`);
  }, [guides.list.length]);

  return (
    <section className="section guides" id="guides">
      <div className="container section-head guides__head">
        <span className="eyebrow">{guides.eyebrow}</span>
        <h2 className="h1">{guides.title}</h2>
        <p className="lead">{guides.sub}</p>
      </div>

      <div
        className="guides__marquee"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={`guides__track ${paused ? 'is-paused' : ''}`}
          ref={trackRef}
        >
          {tripled.map((g, i) => (
            <article
              key={`${g.name}-${i}`}
              className="guide-card"
              style={{ '--accent': g.accent }}
              {...cursorHover('meet')}
            >
              <img className="guide-card__photo" src={g.photo} alt={g.name} loading="lazy" />
              <div className="guide-card__overlay" />
              <span className="guide-card__badge">{g.city}</span>
              <div className="guide-card__body">
                <h3 className="guide-card__name">{g.name}</h3>
                <p className="guide-card__spec">{g.specialty}</p>
                <div className="guide-card__meta">
                  <span className="guide-card__stars">{'★'.repeat(g.rating)}</span>
                  <span className="guide-card__langs">{g.languages}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
