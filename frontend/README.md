# LOKĀL — Travel Website (Frontend)

Marketing site for LOKĀL, built to the DESIGN.md / PRD.md / TRD.md specs.
React 18 + Vite, with GSAP + Lenis + Framer Motion + Swiper.

## Run

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## What's here

**Home page** (`/`) — all 12 sections:
Hero (layered mouse parallax, Ken Burns, floating shapes, scroll-out blur) ·
Ticker marquee · Manifesto (grain overlay) · Golden Triangle SVG map (hover
tooltips, pulse dots) · Destinations (Swiper) · Local Life bento gallery ·
Why Travel Local · Guides (Swiper coverflow) · Stories grid ·
Testimonials (drag-to-scroll with inertia) · CTA (canvas particle network +
magnetic button).

**About page** (`/about`) — Hero (giant word marquee) · Our Story (scroll-synced
timeline + sticky crossfade image) · Mission & Values · Team (3D flip cards) ·
Impact counters (count-up) · Press marquee · gradient CTA.

**System-wide** — custom cursor with contextual states, Lenis smooth scroll,
page transitions, scroll-reveal animations, full responsive + reduced-motion
support, keyboard focus rings, skip link.

## Editing content

All copy, images, guides, testimonials, stories, etc. live in
[`src/data/content.js`](src/data/content.js). This is the stand-in for the
admin CMS described in the PRD — swap values there, or later point the same
shapes at the `/api/v1/*` endpoints in TRD.md without touching component markup.

## Theme

Colors are CSS custom properties in
[`src/styles/global.css`](src/styles/global.css) (`--color-primary`, per-city
accents, etc.), matching the admin-configurable palette in DESIGN.md.

## Images

Your source photos were copied into `public/assets/` (`hero/`, `places/{city}/`,
`local/{city}/`). Replace files there or repoint paths in `content.js`.

## Not included (needs external accounts)

The Express/MongoDB backend + admin panel + Cloudinary pipeline (TRD.md §2–4)
require MongoDB Atlas and Cloudinary credentials. The frontend is structured so
those can be wired in later: content shapes mirror the API models, and
`waLink()` / subscribe forms have clear hook points.
