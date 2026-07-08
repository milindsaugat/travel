import { home } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import { cursorHover } from '../../hooks/useCursor';
import { cityVar } from '../../utils/helpers';

export default function LocalLifeGallery() {
  const { gallery } = home;
  const ref = useReveal({ stagger: 0.06 });

  return (
    <section className="section gallery reveal" ref={ref}>
      <div className="container">
        <div className="section-head gallery__head">
          <span className="eyebrow" data-reveal-child>{gallery.eyebrow}</span>
          <h2 className="h1" data-reveal-child>{gallery.title}</h2>
          <p className="lead" data-reveal-child>{gallery.sub}</p>
        </div>

        <div className="gallery__grid">
          {gallery.images.map((img, i) => (
            <figure
              key={i}
              className={`gallery__cell gallery__cell--${img.size}`}
              data-reveal-child
              {...cursorHover('explore')}
            >
              <img src={img.src} alt={img.label} loading="lazy" />
              <figcaption
                className="gallery__cap"
                style={{ '--accent': cityVar(img.city) }}
              >
                <span className="gallery__cap-city">{img.city}</span>
                <span className="gallery__cap-label">{img.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
