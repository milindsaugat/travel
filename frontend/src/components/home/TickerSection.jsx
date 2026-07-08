import Marquee from '../common/Marquee';
import { home } from '../../data/content';

export default function TickerSection() {
  const { ticker } = home;
  return (
    <section className="ticker" aria-label="Highlights">
      <Marquee items={ticker.items} speed={ticker.speed} className="ticker__marquee" />
    </section>
  );
}
