import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/content';
import { cursorHover } from '../../hooks/useCursor';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar__inner container">
          <Link to="/" className="navbar__logo" {...cursorHover('link')}>
            {siteConfig.brand}
          </Link>

          <nav className="navbar__links" aria-label="Primary">
            {siteConfig.nav.map((l) => (
              <NavItem key={l.label} link={l} />
            ))}
          </nav>

          <div className="navbar__right">
            <Link to="/about" className="btn btn--primary navbar__cta" {...cursorHover('link')}>
              Plan Your Trip
            </Link>
            <button
              className={`navbar__burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <nav className="mobile-menu__links">
              {siteConfig.nav.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i + 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <MenuLink link={l} onClick={() => setOpen(false)} />
                </motion.div>
              ))}
            </nav>
            <div className="mobile-menu__social">
              <a href={siteConfig.social.instagram}>Instagram</a>
              <a href={siteConfig.social.facebook}>Facebook</a>
              <a href={siteConfig.social.youtube}>YouTube</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavItem({ link }) {
  const isHash = link.url.includes('#');
  const cls = 'navbar__link';
  if (isHash) {
    return <a href={link.url} className={cls} {...cursorHover('link')}>{link.label}</a>;
  }
  return <Link to={link.url} className={cls} {...cursorHover('link')}>{link.label}</Link>;
}

function MenuLink({ link, onClick }) {
  const isHash = link.url.includes('#');
  const cls = 'mobile-menu__link';
  if (isHash) return <a href={link.url} className={cls} onClick={onClick}>{link.label}</a>;
  return <Link to={link.url} className={cls} onClick={onClick}>{link.label}</Link>;
}
