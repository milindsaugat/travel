import { about } from '../../data/content';
import useCountUp from '../../hooks/useCountUp';

function Counter({ number, suffix, label }) {
  const [ref, value] = useCountUp(number, { suffix });
  return (
    <div className="impact__counter" ref={ref}>
      <span className="impact__num">{value}</span>
      <span className="impact__label">{label}</span>
    </div>
  );
}

export default function ImpactNumbers() {
  const { impact } = about;
  return (
    <section className="impact">
      <div className="container impact__grid">
        {impact.counters.map((c, i) => (
          <Counter key={i} {...c} />
        ))}
      </div>
    </section>
  );
}
