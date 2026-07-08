import { useEffect, useRef, useState } from 'react';
import { about } from '../../data/content';
import useReveal from '../../hooks/useReveal';

export default function OurStory() {
  const { story } = about;
  const ref = useReveal({ stagger: 0.08 });
  const [active, setActive] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number(e.target.dataset.idx);
            setActive(idx);
          }
        });
      },
      { threshold: 0.6, rootMargin: '-20% 0px -30% 0px' }
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section our-story reveal" ref={ref}>
      <div className="container our-story__grid">
        <div className="our-story__timeline">
          <div className="section-head" data-reveal-child>
            <span className="eyebrow">{story.eyebrow}</span>
            <h2 className="h1">{story.title}</h2>
            <p className="lead">{story.sub}</p>
          </div>

          <ol className="timeline">
            {story.milestones.map((m, i) => (
              <li
                key={i}
                className={`timeline__item ${active === i ? 'is-active' : ''}`}
                data-idx={i}
                data-reveal-child
                ref={(el) => (itemRefs.current[i] = el)}
              >
                <span className="timeline__dot" />
                <span className="timeline__year">{m.year}</span>
                <h3 className="timeline__title">{m.title}</h3>
                <p className="timeline__desc">{m.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="our-story__media">
          <div className="our-story__sticky">
            {story.milestones.map((m, i) => (
              <img
                key={i}
                src={m.image}
                alt={m.title}
                className={active === i ? 'is-active' : ''}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
