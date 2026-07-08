import { about } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import AnimatedText from '../common/AnimatedText';
import Icon from '../common/Icons';

export default function MissionValues() {
  const { mission } = about;
  const ref = useReveal({ stagger: 0.1 });

  return (
    <section className="section section--dark mission reveal" ref={ref}>
      <div className="container">
        <AnimatedText
          as="p"
          className="mission__statement italic-serif"
          text={mission.statement}
          stagger={0.03}
        />

        <div className="mission__values">
          {mission.values.map((v, i) => (
            <article className="value-card" data-reveal-child key={i} style={{ '--accent': v.accent }}>
              <Icon name={v.icon} size={48} className="value-card__icon" />
              <h3 className="h3 value-card__title">{v.title}</h3>
              <p className="value-card__desc">{v.description}</p>
              <span className="value-card__accent" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
