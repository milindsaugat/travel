import { Link } from 'react-router-dom';
import { about, siteConfig } from '../../data/content';
import { waLink } from '../../utils/helpers';
import useReveal from '../../hooks/useReveal';
import { cursorHover } from '../../hooks/useCursor';

export default function AboutCTA() {
  const { cta } = about;
  const ref = useReveal({ stagger: 0.08 });

  return (
    <section className="about-cta reveal" ref={ref}>
      <div className="container about-cta__inner">
        <h2 className="display about-cta__title" data-reveal-child>{cta.headline}</h2>
        <p className="about-cta__sub" data-reveal-child>{cta.sub}</p>
        <div className="about-cta__btns" data-reveal-child>
          <Link to="/#cta" className="btn btn--dark" {...cursorHover('link')}>Plan Your Trip</Link>
          <a href={waLink(siteConfig.social.whatsapp)} className="btn btn--ghost" {...cursorHover('link')}>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
