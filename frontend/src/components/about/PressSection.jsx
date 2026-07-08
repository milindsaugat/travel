import { about } from '../../data/content';
import Marquee from '../common/Marquee';

export default function PressSection() {
  const { press } = about;
  return (
    <section className="section press">
      <div className="container">
        <span className="eyebrow press__eyebrow">{press.eyebrow}</span>
      </div>
      <Marquee
        items={press.logos}
        speed={25}
        separator=""
        className="press__marquee"
        renderItem={(name) => <span className="press__logo">{name}</span>}
      />
    </section>
  );
}
