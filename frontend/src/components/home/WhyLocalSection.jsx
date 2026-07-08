import { home } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import Icon from '../common/Icons';

export default function WhyLocalSection() {
  const { whyLocal } = home;
  const ref = useReveal({ stagger: 0.1 });

  return (
    <section className="section section--muted whylocal reveal" ref={ref}>
      <div className="container whylocal__grid">
        <div className="whylocal__intro">
          <span className="eyebrow" data-reveal-child>{whyLocal.eyebrow}</span>
          <h2 className="h1" data-reveal-child>{whyLocal.title}</h2>
        </div>

        <div className="whylocal__panels">
          {whyLocal.panels.map((p, i) => (
            <article className="whylocal__panel" data-reveal-child key={i}>
              <span className="whylocal__index">0{i + 1}</span>
              <Icon name={p.icon} size={64} className="whylocal__icon" />
              <h3 className="h3">{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
