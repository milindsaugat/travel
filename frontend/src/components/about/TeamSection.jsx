import { about } from '../../data/content';
import useReveal from '../../hooks/useReveal';

export default function TeamSection() {
  const { team } = about;
  const ref = useReveal({ stagger: 0.1 });

  return (
    <section className="section section--muted team reveal" ref={ref}>
      <div className="container">
        <div className="section-head team__head" data-reveal-child>
          <span className="eyebrow">{team.eyebrow}</span>
          <h2 className="h1">{team.title}</h2>
        </div>

        <div className="team__grid">
          {team.members.map((m, i) => (
            <article className="team-card" data-reveal-child key={i}>
              <div className="team-card__inner">
                <div className="team-card__face team-card__front">
                  <img src={m.photo} alt={m.name} loading="lazy" />
                  <div className="team-card__label">
                    <h3 className="team-card__name">{m.name}</h3>
                    <span className="team-card__role">{m.role}</span>
                  </div>
                </div>
                <div className="team-card__face team-card__back">
                  <span className="team-card__role">{m.role}</span>
                  <h3 className="team-card__name">{m.name}</h3>
                  <p className="team-card__bio">{m.bio}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
