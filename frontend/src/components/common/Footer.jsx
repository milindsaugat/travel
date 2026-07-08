import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/content';
import { waLink } from '../../utils/helpers';
import useReveal from '../../hooks/useReveal';
import './Footer.css';

export default function Footer() {
  const ref = useReveal({ stagger: 0.08 });

  const onSubscribe = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    // Placeholder for POST /api/v1/subscribers
    alert('Thanks! You’re on the list.');
  };

  return (
    <footer className="footer reveal" ref={ref}>
      <div className="container footer__grid">
        <div className="footer__col" data-reveal-child>
          <span className="footer__logo">{siteConfig.brand}</span>
          <p className="footer__tag">{siteConfig.tagline}</p>
          <div className="footer__social">
            <a href={siteConfig.social.instagram} aria-label="Instagram">Instagram</a>
            <a href={siteConfig.social.facebook} aria-label="Facebook">Facebook</a>
            <a href={siteConfig.social.youtube} aria-label="YouTube">YouTube</a>
            <a href={waLink(siteConfig.social.whatsapp)} aria-label="WhatsApp">WhatsApp</a>
          </div>
        </div>

        <div className="footer__col" data-reveal-child>
          <h4 className="footer__label">Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><a href="/#destinations">Destinations</a></li>
            <li><a href="/#guides">Our Guides</a></li>
            <li><a href="/#stories">Stories</a></li>
          </ul>
        </div>

        <div className="footer__col" data-reveal-child>
          <h4 className="footer__label">Cities</h4>
          <ul>
            <li><a href="/#destinations">Delhi</a></li>
            <li><a href="/#destinations">Agra</a></li>
            <li><a href="/#destinations">Jaipur</a></li>
          </ul>
        </div>

        <div className="footer__col" data-reveal-child>
          <h4 className="footer__label">Stay Connected</h4>
          <p className="footer__note">Local stories, hidden places — in your inbox.</p>
          <form className="footer__form" onSubmit={onSubscribe}>
            <input type="email" required placeholder="Your email" aria-label="Email" />
            <button type="submit" className="btn btn--primary">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>{siteConfig.copyright}</span>
        <div className="footer__legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
