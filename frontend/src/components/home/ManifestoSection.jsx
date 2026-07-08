import { home } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import AnimatedText from '../common/AnimatedText';

function Stat({ number, label }) {
  return (
    <div className="manifesto__stat" data-reveal-child>
      <span className="manifesto__stat-num">{number}</span>
      <span className="manifesto__stat-label">{label}</span>
    </div>
  );
}

export default function ManifestoSection() {
  const { manifesto } = home;
  const ref = useReveal({ stagger: 0.12 });

  return (
    <section className="section section--dark manifesto reveal" ref={ref}>
      <div className="manifesto__grain" />
      <div className="container manifesto__inner">
        <span className="eyebrow" data-reveal-child>{manifesto.eyebrow}</span>
        <AnimatedText
          as="blockquote"
          className="manifesto__quote italic-serif"
          text={manifesto.quote}
          stagger={0.04}
        />
        <p className="manifesto__support" data-reveal-child>{manifesto.supporting}</p>

        <div className="manifesto__stats">
          {manifesto.stats.map((s, i) => (
            <Stat key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
