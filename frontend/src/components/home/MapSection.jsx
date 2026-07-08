import { useState } from 'react';
import { home } from '../../data/content';
import useReveal from '../../hooks/useReveal';
import { cityVar } from '../../utils/helpers';
import { cursorHover } from '../../hooks/useCursor';

// Approx positions on a 400x460 artistic map canvas
const POS = {
  Delhi: { x: 210, y: 120 },
  Agra: { x: 250, y: 230 },
  Jaipur: { x: 120, y: 285 },
};

export default function MapSection() {
  const { map } = home;
  const ref = useReveal({ stagger: 0.1 });
  const [active, setActive] = useState(null);

  const pts = map.cities.map((c) => POS[c.name]);
  const triangle = pts.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section className="section section--muted mapsec reveal" id="map" ref={ref}>
      <div className="container mapsec__grid">
        <div className="mapsec__text">
          <span className="eyebrow" data-reveal-child>{map.eyebrow}</span>
          <h2 className="h1 mapsec__title" data-reveal-child>{map.title}</h2>
          {map.body.map((p, i) => (
            <p key={i} className="mapsec__body" data-reveal-child>{p}</p>
          ))}
          <div className="mapsec__pills" data-reveal-child>
            {map.cities.map((c) => (
              <a
                key={c.name}
                href="#destinations"
                className="mapsec__pill"
                style={{ '--pill': cityVar(c.name) }}
                onMouseEnter={() => setActive(c.name)}
                onMouseLeave={() => setActive(null)}
                {...cursorHover('link')}
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mapsec__map" data-reveal-child>
          <svg viewBox="0 0 400 460" className="mapsec__svg" role="img" aria-label="Golden Triangle map">
            <defs>
              <linearGradient id="triGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.28" />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.1" />
              </linearGradient>
              <filter id="dotGlow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Stylised north-India outline */}
            <path
              className="mapsec__outline"
              d="M150 40 L210 55 L250 45 L300 90 L320 150 L300 210 L330 260 L300 320 L240 360 L180 420 L120 400 L80 340 L60 270 L90 210 L70 150 L100 90 Z"
            />
            <polygon className="mapsec__triangle" points={triangle} fill="url(#triGrad)" />

            {/* Animated dashed connectors */}
            {pts.map((p, i) => {
              const q = pts[(i + 1) % pts.length];
              return (
                <line
                  key={i}
                  className="mapsec__connector"
                  x1={p.x} y1={p.y} x2={q.x} y2={q.y}
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
              );
            })}

            {map.cities.map((c) => {
              const p = POS[c.name];
              const on = active === c.name;
              return (
                <g key={c.name} transform={`translate(${p.x},${p.y})`}>
                  <circle className="mapsec__pulse" r="7" style={{ fill: cityVar(c.name) }} />
                  <circle className="mapsec__halo" r={on ? 13 : 11} style={{ stroke: cityVar(c.name) }} />
                  <circle
                    className="mapsec__dot"
                    r={on ? 8 : 6}
                    filter="url(#dotGlow)"
                    style={{ fill: cityVar(c.name) }}
                    onMouseEnter={() => setActive(c.name)}
                    onMouseLeave={() => setActive(null)}
                  />
                  <text className="mapsec__city-label" x="16" y="5">{c.name}</text>
                  {on && (
                    <foreignObject x="14" y="12" width="220" height="150">
                      <div className="mapsec__tooltip" style={{ '--pill': cityVar(c.name) }}>
                        <strong>{c.name}</strong>
                        <ul>
                          {c.highlights.map((h, i) => <li key={i}>{h}</li>)}
                        </ul>
                        <span>{c.guideCount} local guides</span>
                      </div>
                    </foreignObject>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
