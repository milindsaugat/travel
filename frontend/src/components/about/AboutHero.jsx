import { Link } from 'react-router-dom';
import { about } from '../../data/content';
import Marquee from '../common/Marquee';
import AnimatedText from '../common/AnimatedText';
import useReveal from '../../hooks/useReveal';

export default function AboutHero() {
  const { hero } = about;
  const ref = useReveal({ stagger: 0.06 });

  return (
    <section className="about-hero reveal" ref={ref}>
      <div className="about-hero__bg" style={{ backgroundImage: `url(${hero.bgImage})` }} />
      <div className="about-hero__overlay" />
      <div className="about-hero__marquee" aria-hidden="true">
        <Marquee items={hero.marqueeWords} speed={40} separator="•" />
      </div>

      <div className="container about-hero__content">
        <span className="eyebrow" data-reveal-child>{hero.eyebrow}</span>
        <AnimatedText as="h1" className="about-hero__title" text={hero.title} stagger={0.05} />
        <p className="lead about-hero__sub" data-reveal-child>{hero.subtitle}</p>
        <nav className="about-hero__crumb" data-reveal-child>
          <Link to="/">Home</Link> <span>›</span> <span>About</span>
        </nav>
      </div>
    </section>
  );
}
