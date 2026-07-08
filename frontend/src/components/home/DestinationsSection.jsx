import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Keyboard, Mousewheel } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { home } from '../../data/content';
import { cursorHover } from '../../hooks/useCursor';

export default function DestinationsSection() {
  const { destinations } = home;

  return (
    <section className="section section--dark dest" id="destinations">
      <div className="container dest__head">
        <span className="eyebrow">Destinations</span>
        <h2 className="h1 dest__title">Three Cities, Walked Differently</h2>
      </div>

      <Swiper
        className="dest__swiper"
        modules={[Pagination, Keyboard, Mousewheel]}
        slidesPerView={1.08}
        centeredSlides
        spaceBetween={24}
        grabCursor
        keyboard={{ enabled: true }}
        pagination={{ clickable: true }}
        breakpoints={{
          900: { slidesPerView: 1.35, spaceBetween: 48 },
          1200: { slidesPerView: 1.45, spaceBetween: 56 },
        }}
      >
        {destinations.map((d, i) => (
          <SwiperSlide key={d.city}>
            <article
              className="dest__panel"
              style={{ '--accent': d.accent }}
              {...cursorHover('explore')}
            >
              <div className="dest__bg" style={{ backgroundImage: `url(${d.bgImage})` }} />
              <div className="dest__overlay" />
              <span className="dest__num">0{i + 1}</span>
              <div className="dest__content">
                <h3 className="dest__city">{d.city}</h3>
                <ul className="dest__exp">
                  {d.experiences.map((e, j) => (
                    <li key={j}>{e}</li>
                  ))}
                </ul>
                <a href="#cta" className="btn dest__cta" {...cursorHover('link')}>
                  {d.ctaLabel}
                </a>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
