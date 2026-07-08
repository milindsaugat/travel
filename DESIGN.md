# DESIGN.md — LOKĀL Travel Website
*Visual Design System & Section-by-Section Specifications*
*Version 1.0 | Scope: Home Page + About Page*

---

## 1. Brand Identity Concept

### Website Name (Placeholder)
**Suggested: "LOKĀL"** — Local + global travel brand, short, memorable, pronounceable across cultures.
Final name to be confirmed by client. All references below use LOKĀL as placeholder.

### Design Philosophy — "Raw Luxury"
The unpolished beauty of India's streets meets the aspirational wanderlust of global travelers.
We are not selling a postcard. We are selling a lived experience.

**Visual Anchors:**
- Texture: Linen, aged paper, terracotta, hand-block print motifs
- Contrast: Bold editorial type against rich, saturated photography
- Motion: Slow, deliberate, intentional — like a traveler absorbing a new city for the first time
- Light: Warm golden-hour light references throughout

**Brand Personality:**
- Authentic — not touristy or performative
- Warm — not corporate or polished to the point of coldness
- Adventurous — not extreme or adrenaline-coded
- Knowledgeable — not preachy or lecture-mode
- Modern — not clichéd "Indian kitsch" (no overused mandalas or lotus flowers as decorative filler)

---

## 2. Color System (Admin-Configurable via CSS Variables)

All colors are stored as CSS custom properties and managed entirely through the admin panel.
The values below are suggested defaults only — admin can change all of them.

```css
:root {
  /* === PRIMARY PALETTE === */
  --color-primary:       #E8873A;   /* Saffron Gold — warmth, India, adventure */
  --color-secondary:     #1C1B4B;   /* Deep Indigo — depth, trust, night markets */
  --color-accent:        #D4522A;   /* Terracotta — earthiness, culture, authenticity */

  /* === BACKGROUNDS === */
  --color-bg:            #FAF7F2;   /* Warm Ivory — clean, breathable */
  --color-bg-dark:       #0E0D0B;   /* Near Black — dark sections */
  --color-bg-muted:      #F0EBE3;   /* Warm Grey — alternating sections */

  /* === TEXT === */
  --color-text:          #1A1814;   /* Warm Near-Black */
  --color-text-light:    #6B6459;   /* Warm Mid-Grey */
  --color-text-inverse:  #FAF7F2;   /* On dark backgrounds */

  /* === UTILITY === */
  --color-border:        #E2D9CE;
  --color-overlay:       rgba(14, 13, 11, 0.60);

  /* === DESTINATION ACCENTS (also admin-configurable) === */
  --color-agra:          #C97B4B;   /* Sandstone — Taj Mahal / Mughal era */
  --color-jaipur:        #D94F7C;   /* Rose Pink — Pink City */
  --color-delhi:         #3D6FA8;   /* Imperial Blue — Delhi Sultanate heritage */
}
```

### Admin Color Panel — Configurable Fields
| Field | CSS Variable | Default |
|---|---|---|
| Primary Color | `--color-primary` | #E8873A |
| Secondary Color | `--color-secondary` | #1C1B4B |
| Accent Color | `--color-accent` | #D4522A |
| Light Background | `--color-bg` | #FAF7F2 |
| Dark Background | `--color-bg-dark` | #0E0D0B |
| Primary Text | `--color-text` | #1A1814 |
| Agra Accent | `--color-agra` | #C97B4B |
| Jaipur Accent | `--color-jaipur` | #D94F7C |
| Delhi Accent | `--color-delhi` | #3D6FA8 |

Admin also gets 4 preset palettes:
- **Default** — Saffron & Indigo (as above)
- **Desert Dusk** — Burnt orange + deep brown tones
- **Monsoon** — Teal + forest green tones
- **Marble & Gold** — Black + metallic gold (luxury)

---

## 3. Typography

### Font Families
```css
/* Headings — Editorial Serif: emotion, heritage, weight */
--font-display: 'Playfair Display', 'DM Serif Display', Georgia, serif;
/* Weights used: 400, 700, 900 (italic for emphasis) */

/* Body — Modern Humanist Sans: readable, clean, international */
--font-body: 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif;
/* Weights used: 300, 400, 500, 600 */

/* Labels / UI / Tags — Geometric: structured, confident */
--font-label: 'Syne', 'Outfit', monospace;
/* Weights used: 400, 600, 700 */
/* Always uppercase with letter-spacing: 0.12em for labels */
```

### Type Scale
| Token | Mobile | Tablet | Desktop | Usage |
|---|---|---|---|---|
| `--text-display` | 52px / 1.0 lh | 72px | 96–120px | Hero headline |
| `--text-h1` | 38px / 1.1 lh | 52px | 68px | Section headings |
| `--text-h2` | 28px / 1.2 lh | 38px | 52px | Sub-section headings |
| `--text-h3` | 22px / 1.3 lh | 26px | 34px | Card titles |
| `--text-body-lg` | 18px / 1.6 lh | 20px | 22px | Lead paragraphs |
| `--text-body` | 15px / 1.7 lh | 16px | 18px | Body text |
| `--text-small` | 13px | 13px | 14px | Captions, helper text |
| `--text-label` | 10px | 11px | 12px | Tags, eyebrows (uppercase) |

---

## 4. Layout & Spacing Grid

- **Desktop:** 12-column grid, 80px side gutter, max-width 1440px centered
- **Tablet (md):** 8-column, 40px gutter
- **Mobile:** 4-column, 20px gutter — no horizontal overflow except intentional sliders
- **Section vertical padding:** 140px top/bottom desktop → 80px tablet → 56px mobile
- **Component gap (standard):** 32px desktop, 24px mobile

---

## 5. Motion Principles

### Core Rules
1. **Every scroll interaction is a revelation** — content is discovered, not presented.
2. **Mouse is the secret layer** — mouse movements unlock hidden animation depth.
3. **Nothing snaps** — all transitions use easing curves, nothing is instant.
4. **Mobile is touch-first** — scroll-linked animations replace mouse events on touch devices.
5. **Reduced motion respected** — all GSAP animations gated behind `prefers-reduced-motion: no-preference`.

### Easing Tokens
```js
const ease = {
  out:     [0.16, 1, 0.3, 1],          // Primary snap landing
  inOut:   [0.45, 0, 0.55, 1],         // Balanced transitions
  smooth:  "power3.out",               // GSAP standard scroll
  elastic: "elastic.out(1, 0.3)",      // GSAP bouncy reveal
  expo:    "expo.out",                 // Fast-in, slow settle
};
```

### Lenis Configuration
```js
new Lenis({
  duration:        1.4,
  easing:          (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction:       'vertical',
  smooth:          true,
  mouseMultiplier: 0.8,
  smoothTouch:     false,   // Native on mobile for authenticity
  touchMultiplier: 2,
});
// Connected to GSAP ticker + ScrollTrigger.update
```

### GSAP ScrollTrigger Defaults
```js
{
  start:          "top 82%",
  end:            "bottom 18%",
  toggleActions:  "play none none reverse",
  scrub:          false,   // Only enabled on pinned sections
}
```

---

## 6. HOME PAGE — Section Design Specifications

### SECTION 1: HERO
**Viewport:** 100vh (100dvh for mobile notch safe area)
**Type:** Full-bleed image/video with layered parallax

**Layout:**
- Centered text block (vertically and horizontally centered)
- 3 image layers stacked: foreground silhouette → midground architecture → background sky
- Floating abstract shape elements drifting slowly

**Content:**
- Eyebrow label: `"The Golden Triangle • Local Experience"` — Syne font, 12px, uppercase, letter-spaced, var(--color-primary) color
- H1: `"Travel With Your Local Guide"` — Playfair Display, display size, 2-line break after "Your"
- Subtext: Single sentence, 12–15 words max, body-lg size
- CTA Primary: `"Begin Your Journey"` — filled button, var(--color-primary)
- CTA Secondary: `"Watch Our Story"` — ghost/outline button, white border
- Scroll indicator: Thin animated vertical line that grows downward, with small text "SCROLL" below

**Animations:**
| Element | Animation | Trigger | Details |
|---|---|---|---|
| H1 | GSAP SplitText by words | Mount | Words slide up from clip-path `inset(0 0 100% 0)`, stagger 0.08s, ease power3.out |
| Eyebrow | Fade + slide up | Mount | 0.3s delay after H1 starts |
| Subtext | Fade up | Mount | 0.5s delay |
| CTAs | Fade up scale | Mount | 0.7s delay, scale 0.95→1 |
| Hero layers | Mouse-move parallax | Mousemove | Framer Motion useMotionValue + useSpring; foreground ±20px, mid ±10px, bg ±5px |
| Background | Ken Burns zoom | Passive CSS | `scale(1.08) → scale(1.0)` over 20s, CSS animation |
| Floating shapes | Drift loop | Passive | GSAP `.to()` infinite loop, slow (8–12s per loop), different paths per shape |
| On scroll exit | Text blur-out + scale-up | ScrollTrigger scrub:1 | `filter: blur(0→8px)`, `scale(1→1.05)`, opacity 1→0 by 30% scroll |

**Floating Shape Design:**
- 3–4 abstract shapes: thin circle, rotated square, organic blob
- Colors: var(--color-primary) at 12–18% opacity
- Sizes: 80px to 200px diameter
- Admin-configurable: count, opacity

**Mobile:** Mouse parallax disabled. Single layer background image. Floating shapes reduced to 2.

---

### SECTION 2: TICKER / MARQUEE
**Height:** 64px desktop, 48px mobile
**Background:** var(--color-secondary)
**Type:** Infinite horizontal scroll marquee

**Content (admin-editable items array):**
`AGRA • TAJ MAHAL • JAIPUR • HAWA MAHAL • DELHI • OLD DELHI LANES • LOCAL CHAI • STREET FOOD • HIDDEN BAZAARS • LIVING CULTURE • REAL INDIA •`

**Typography:** Syne, 16px desktop / 13px mobile, white, uppercase, letter-spacing 0.08em
**Separator:** `•` (bullet, slightly larger)

**Animation:**
- CSS `@keyframes marquee-scroll` with `translateX(-50%)` on the duplicated content
- Default speed: 35s per full loop
- On hover: pause animation (cursor: default)
- Scroll-velocity linked: Lenis scroll speed increases marquee speed proportionally via JS `animation-duration` update

---

### SECTION 3: MANIFESTO / PHILOSOPHY
**Background:** var(--color-bg-dark) (always dark, non-configurable for contrast integrity)
**Min-height:** 100vh

**Layout:**
- Centered, max-width 900px
- Eyebrow: `"Why we exist"` — Syne, label style, var(--color-primary)
- Large quote text: 24–36px (body-lg to h2 range), Playfair Display italic, var(--color-text-inverse)
- Supporting paragraph: 16–18px, body font, muted color, max-width 600px
- Stats row: 3 numbers with labels below, separated by vertical dividers

**Featured Quote (placeholder, admin-editable):**
> *"We don't take you to the Taj Mahal. We take you to the family that's lived in its shadow for four hundred years."*

**Stats (admin-editable):**
- `12+` Verified Local Guides
- `3` Cities, Thousands of Stories
- `100+` Unique Local Experiences

**Animations:**
| Element | Animation | Details |
|---|---|---|
| Quote text | GSAP SplitText by line | Lines clip-reveal bottom-to-top, stagger 0.15s |
| Stats numbers | CountUp on enter | GSAP custom countup, ease power2.out, 1.2s duration |
| Stats labels | Fade up | 0.1s stagger after numbers start |
| Background | Grain texture overlay | CSS `noise.svg` as pseudo-element, opacity 0.04, slow pan animation |

---

### SECTION 4: GOLDEN TRIANGLE MAP
**Background:** var(--color-bg-muted)
**Layout:** Two-column — Left: text panel (40%), Right: SVG map (60%)

**Left Panel:**
- Eyebrow label
- H2: `"The Golden Triangle"` 
- 2-paragraph description (admin-editable)
- Three city pills (Delhi | Agra | Jaipur) — clicking smoothly scrolls to destinations section

**Right Panel — SVG Map:**
- Minimal outline of North India (simplified, artistic — not realistic map)
- Golden Triangle highlighted as filled translucent polygon
- Three glowing pulse dots for Delhi, Agra, Jaipur
- Dashed animated connecting lines between cities
- City name labels with small icon

**Interactions:**
- Hover on city dot → tooltip card slides up (city name, 2 highlights, guide count)
- Click city dot → smooth scroll to Destinations section, that city highlighted
- When map enters viewport → GSAP DrawSVG animates the connecting lines drawing in
- City dots have ripple pulse animation (CSS keyframes)
- Custom cursor when over map: crosshair/compass icon (32px)

**Animation Sequence on Scroll Enter:**
1. India outline fades in (GSAP opacity 0→1, 0.6s)
2. Triangle polygon fills in (GSAP opacity 0→0.15, 0.5s, delayed 0.3s)
3. Connecting lines draw (GSAP DrawSVG "0%" → "100%", stagger 0.3s, 1.5s each)
4. City dots appear with scale bounce (scale 0→1, elastic ease)
5. City labels fade in (stagger after dots)

**Mobile:** Map is full-width below the text panel, simplified (no hover tooltips → tap tooltips)

---

### SECTION 5: DESTINATIONS (3 Cities)
**Background:** var(--color-bg-dark)
**Type:** Horizontally pinned panel scroll (desktop) / Swiper carousel (mobile/tablet)
**Min-height:** 100vh pinned section

**Desktop Behavior:**
- Section pins to viewport as user scrolls
- 3 full-height panels revealed sequentially via horizontal GSAP translate
- Each panel = full viewport width and height
- Scrolling DOWN moves LEFT through panels (GSAP ScrollTrigger + scrub)

**Each Panel Design:**
- Background: Full-bleed high-quality city photo (Cloudinary, admin-uploaded)
- Gradient overlay: bottom 60% dark gradient for text readability
- City name: Bottom-left, display size, Playfair Display, white
- City accent color: Left border (8px) + color on interactive elements
- 3 experience bullets: Hidden by default, revealed on hover
- "Explore [City]" button: Bottom left, outlined white, changes to city accent color on hover
- Panel number: Top right, small, Syne, muted

**Panel Hover Effect (desktop):**
- Background image scales 1.0 → 1.04 (GSAP or CSS transition)
- Experience bullets slide up from bottom (GSAP stagger)
- City name moves up slightly to make room
- Cursor becomes "EXPLORE" text cursor

**GSAP Implementation:**
```js
// Horizontal pin + scrub
gsap.to(panelsContainer, {
  x: () => -(panelsContainer.offsetWidth - window.innerWidth),
  ease: "none",
  scrollTrigger: {
    trigger: sectionWrapper,
    pin: true,
    scrub: 1,
    end: () => `+=${panelsContainer.offsetWidth - window.innerWidth}`,
    invalidateOnRefresh: true,
  }
});
```

**Mobile/Tablet — Swiper Carousel:**
```js
// Swiper config
{
  slidesPerView: 1.08,
  centeredSlides: true,
  spaceBetween: 16,
  grabCursor: true,
  loop: true,
  pagination: { clickable: true },
  // Custom pagination dots in city accent colors
}
```
- Cards are 85vh tall on mobile
- Experiences always visible (no hover state on touch)

---

### SECTION 6: LOCAL LIFE GALLERY
**Background:** var(--color-bg)
**Type:** Asymmetric bento/masonry grid

**Grid Layout (desktop — 12-col):**
```
[ Large 1 (4col x 2row) ][ Med 2 (4col x 1row) ][ Med 3 (4col x 1row) ]
[ Small 4 (2col x 1row) ][ Small 5 (2col x 1row) ][ Large 6 (4col x 2row) ][ Med 7 (4col x 1row) ]
[ Med 8 (4col x 1row) ][ Med 9 (4col x 1row) ]
```
Total: 9 images (admin can upload 8–12, grid auto-adjusts)

**Each Image Cell:**
- Full-cover image
- Hover: 
  - Color overlay slides up from bottom (city accent color, 70% opacity)
  - Hover label text appears: e.g., "Morning Chai Ritual" (Syne, 14px, white)
  - Cursor: `+` or magnifying glass icon
- Alt text: Admin-defined per image (SEO + accessibility)

**Animations:**
- GSAP ScrollTrigger stagger: cells fade-in + translateY 40px → 0, staggered 0.06s each
- Parallax on scroll: Each cell moves at slightly different speed (±15px range, different per cell) using ScrollTrigger scrub
- Grid entrance is top-to-bottom-left-to-right reading order

**Mobile:** 2-column masonry (CSS columns: 2), simpler parallax, tap-to-reveal label

---

### SECTION 7: WHY TRAVEL LOCAL
**Background:** var(--color-bg-muted)
**Type:** Horizontal pinned panels OR sticky side scroll (4 panels)

**Desktop — Pinned Horizontal Panels:**
- Left half: stays fixed — shows section title, progress indicator (1/4 dots)
- Right half: panels slide up sequentially on scroll
- Each panel: Large icon (SVG, 80px), H3 title, 2-sentence description

**4 Panels (admin-editable content):**
1. **Real Connections** — "Meet the families, shopkeepers, and artisans whose daily lives unfold in the same lanes your guidebook skips."
2. **Hidden Places** — "Streets that don't exist on Google Maps. Courtyards behind locked gates that open for those who know to ask."
3. **Living Food** — "Not restaurant food. The dal your guide's mother makes, the chai from the stall that's been there since 1962."
4. **Living Culture** — "Festivals, morning rituals, evening prayers — the rhythms of a city that continue whether tourists are watching or not."

**Icon Style:** Thin line SVG icons (2px stroke), warm color, 80px × 80px, admin selects from provided icon set of 20 icons

**Animation (Right Panel Stack):**
```js
// Each panel enters from bottom, previous exits to top
// Pinned section, 4× viewport scroll distance allocated
ScrollTrigger — scrub: 1
// Panel 1: visible 0–25% of section scroll
// Panel 2: enters at 25%, exits at 50%
// Panel 3: enters at 50%, exits at 75%
// Panel 4: enters at 75%, exits at 100%
```

**Progress Dots:** 4 dots on left panel, active dot fills with var(--color-primary), transitions smoothly as scroll progresses

**Mobile:** Vertical stack, each panel is a card, stagger fade-in on scroll

---

### SECTION 8: MEET THE GUIDES
**Background:** var(--color-bg)
**Type:** Swiper.js carousel — Cards effect or Coverflow

**Header:**
- Eyebrow: `"Your Guides"`
- H2: `"The People Behind the Experience"`
- Subtext: 1 line
- View All button (right-aligned on desktop)

**Guide Card Design:**
- Size: 320px wide × 460px tall (portrait ratio)
- Background: Guide photo, full-cover
- Bottom overlay (gradient): name, city badge, specialty text
- City badge: small pill with city accent color
- Languages: small flag emojis
- Rating: Star row
- Hover: Card slightly lifts (translateY -6px), "Meet [Name]" label appears
- Inactive cards: opacity 0.6, scale 0.88

**Swiper Config:**
```js
{
  effect: 'coverflow',
  coverflowEffect: {
    rotate: 8,
    stretch: 0,
    depth: 120,
    modifier: 1,
    slideShadows: false,
  },
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 'auto',  // 1.4 visible on desktop, 1.08 mobile
  spaceBetween: 24,
  loop: true,
  autoplay: { delay: 3500, disableOnInteraction: true },
  speed: 600,
}
```

**Custom Cursor:** When hovering over guide carousel → cursor changes to show "DRAG" text (Syne, 12px, white on dark circle bg)

**Mobile:** slidesPerView: 1.08, no coverflow, basic fade pagination

---

### SECTION 9: TRAVEL STORIES
**Background:** var(--color-bg-muted)
**Type:** 3-column article card grid (latest 3 "featured" posts from blog)

**Header:**
- Eyebrow: `"Travel Stories"`
- H2: `"From the Streets We've Walked"`
- Right: `"View All Stories →"` link

**Each Story Card:**
- Thumbnail: 16:9 ratio image
- Category tag: pill badge (e.g., `"Jaipur • Food"`) — Syne, 10px, city accent color
- Title: H3, Playfair Display, 2-line max
- Excerpt: 2 lines, body font, muted color
- Meta row: Guide name avatar + name + `·` + date + `·` + read time
- Hover:
  - Thumbnail zooms: scale 1→1.06, overflow hidden clip
  - Title: color shifts to var(--color-primary)
  - Card: subtle shadow + translateY -4px

**Animation:** GSAP ScrollTrigger stagger — cards fade-in + translateY 50px → 0, stagger 0.1s

---

### SECTION 10: TESTIMONIALS
**Background:** var(--color-bg-dark)
**Type:** Horizontal drag-to-scroll strip (vanilla mouse drag, NOT Swiper)

**Header (above strip):**
- Eyebrow: `"Travelers Say"`
- H2: `"Real Words, Real Journeys"` — white, centered
- Hint text: `"← drag to explore →"` — Syne, label size, muted, centered

**Strip Layout:**
- Full viewport width, scroll horizontally
- Cards: 380px wide (desktop), 300px (mobile)
- 4–8 testimonial cards visible (depends on count in DB)
- Peek: last card partially visible to hint at more

**Each Testimonial Card:**
- Background: slightly lighter than section bg (muted dark card)
- Large open-quote symbol: `"` — 80px, var(--color-primary), Playfair italic, top-left
- Quote text: 50–80 words, body-lg, white
- Divider: 40px line, var(--color-primary)
- Tourist photo: 48px circle avatar
- Tourist name + country flag emoji
- Guide credited: `"Guide: [Name]"` — Syne, small, muted

**Drag Implementation (Vanilla JS):**
```js
// useDragScroll.js hook
// mousedown → isDown = true, record startX, scrollLeft
// mousemove → calculate drag delta × 1.5 friction multiplier, apply scrollLeft
// mouseup → inertia momentum loop (velocity *= 0.92 per frame via rAF)
// touch → native overflow-x scroll (no custom JS needed)
```
- Cursor: `grab` on hover, `grabbing` while dragging
- `user-select: none` on all card text while dragging

---

### SECTION 11: START YOUR JOURNEY (CTA)
**Background:** var(--color-bg-dark) with animated canvas overlay
**Min-height:** 100vh

**Layout:** Centered, full-screen

**Canvas Animation:**
- 80–120 particles: small dots + thin connecting lines
- Colors: var(--color-primary) at 20–40% opacity
- Drift: slow random movement, speed ~0.3px/frame
- Connect lines: when 2 particles are within 150px, draw line with opacity proportional to distance
- Implementation: HTML5 Canvas, requestAnimationFrame, no external lib

**Content:**
- Eyebrow: `"Ready?"`
- H2: `"See the India No Tour Package Shows You"` — Playfair, large, white
- Subtext: 1–2 lines, muted
- Email input + "Join Us" button (inline row)
- OR divider: `"or connect directly"`
- WhatsApp CTA button: `"Chat on WhatsApp ↗"` — green, Syne

**Magnetic Button Effect:**
- "Join Us" button has magnetic hover — cursor in 80px radius → button follows cursor position (Framer Motion translateX/Y spring)

**Animation on Scroll Enter:** GSAP stagger — eyebrow → H2 → subtext → inputs

---

### SECTION 12: FOOTER
**Background:** var(--color-bg-dark) (or slightly darker)
**Layout:** 4 columns desktop, 2×2 tablet, 1-col mobile

**Column 1 — Brand:**
- Logo (admin-uploaded, falls back to text "LOKĀL" in Playfair)
- Tagline (admin-editable, 1 line)
- Social icons: Instagram, Facebook, YouTube, WhatsApp (all admin-editable links)

**Column 2 — Explore:**
- Label: `"EXPLORE"` — Syne uppercase
- Links: Home, About, Destinations, Our Guides, Stories, Contact

**Column 3 — Cities:**
- Label: `"CITIES"` — Syne uppercase
- Agra, Jaipur, Delhi + sub-links per city (coming soon)

**Column 4 — Stay Connected:**
- Newsletter mini-form: email input + subscribe button
- Text: `"Local stories, hidden places — in your inbox."`

**Bottom Bar:**
- Left: Copyright text (admin-editable)
- Right: Privacy Policy | Terms links

**Animation:** Footer columns fade up on scroll enter, stagger 0.08s per column

---

## 7. ABOUT PAGE — Section Design Specifications

### ABOUT SECTION 1: HERO
**Height:** 65–70vh
**Type:** Full-bleed image with centered text overlay

**Content:**
- Scrolling background text marquee (behind the image): Hindi transliteration words drifting slowly — `"SATHI • SAFAR • DESI • LOCAL • GALI • BAZAAR •"` — very large, very low opacity (5%), Playfair, acting as texture
- Eyebrow: `"Our Story"` or `"About LOKĀL"`
- H1: Page title — Playfair, display size, white
- Breadcrumb: `Home > About` — small, muted

**Animation:** Same SplitText entrance as home hero, shorter stagger

---

### ABOUT SECTION 2: OUR STORY
**Background:** var(--color-bg)
**Layout:** Left — vertical timeline (40%), Right — large image that changes per milestone (60%)

**Timeline Design:**
- Vertical line running from top to bottom of section
- Circular milestone dots on the line, in var(--color-primary)
- Line animates from top downward as user scrolls (GSAP DrawSVG or height animation)
- Each milestone: Year (Syne, label, primary color), Title (H3, Playfair), Description (body)
- Right image: sticky, crossfades to corresponding milestone image as user scrolls past each dot

**Milestone Count:** 3–5 (admin CRUD — year, title, description, optional image)

**Animation:**
- Vertical line draws downward (ScrollTrigger scrub)
- Each milestone fades in as line reaches its dot
- Right image crossfades (opacity transition) on milestone change

---

### ABOUT SECTION 3: MISSION & VALUES
**Background:** var(--color-bg-dark)
**Layout:**
- Top: Full-width large mission statement (italic Playfair, 28–40px, centered, white)
- Below: 3–4 value cards in a row

**Mission Statement (admin-editable):**
> *"We believe the most meaningful travel happens between monuments, in the alleys that Google Maps hasn't indexed and conversations that no translation app can replicate."*

**Value Cards:**
- Icon: 48px SVG (line style)
- Title: H3, white
- Description: 2 sentences, muted
- Bottom accent: 3px line in city accent colors, alternating per card

**Animation:** Mission statement clips in per line → value cards stagger-fade from below

---

### ABOUT SECTION 4: THE TEAM
**Background:** var(--color-bg-muted)
**Layout:** 3–4 cards in a row (or 2+2 on tablet)

**Each Card:**
- Photo: square or portrait aspect ratio
- Name: H3
- Role: Syne, uppercase, small, primary color
- Bio: 2–3 lines

**Hover Effect:**
- CSS 3D card flip (Y-axis, 0.6s) — front shows photo + name, back shows bio text
- OR: Overlay slides up over image with bio text

**Toggle in admin:** Show/Hide individual members

**Animation:** GSAP stagger reveal on scroll enter

---

### ABOUT SECTION 5: IMPACT NUMBERS
**Background:** var(--color-secondary) (deep indigo)
**Layout:** 4 equal-width counter columns

**Each Counter:**
- Number: Display size (64–80px), Playfair, white
- Suffix: Same size, var(--color-primary)
- Label: Syne, uppercase, small, muted/white-70

**Content (admin-editable: number + suffix + label):**
- `12+` Verified Local Guides
- `3` Golden Triangle Cities
- `100+` Unique Experiences
- `500+` Happy Travelers

**Animation:** CountUp on scroll enter — numbers animate from 0 to target value over 1.5s, ease power2.out. Divider lines between counters draw in (width 0→100%) as counters count.

---

### ABOUT SECTION 6: FEATURED IN / PARTNERS
**Background:** var(--color-bg)
**Type:** Infinite logo marquee (same component as ticker but slower)

**Header:**
- `"As Seen In"` or `"Our Partners"` — Syne, label, centered

**Logo Strip:**
- Logos: grayscale by default, color on hover
- Height: 40px per logo (standardized)
- Gap: 64px between logos
- Speed: 25s per loop (slower and more dignified than ticker)
- Admin: upload logos (PNG/SVG), set link, drag to reorder, toggle visible

---

### ABOUT SECTION 7: ABOUT CTA
**Background:** Warm gradient — var(--color-primary) 0% → var(--color-accent) 100%
**Layout:** Centered, compact (~50vh)

**Content:**
- H2: `"Travel With Us"` — Playfair, white
- Subtext: 1 line
- Two buttons: `"Plan Your Trip"` (filled, dark) + `"Chat on WhatsApp"` (outlined, white)

---

## 8. Navigation Bar

**Initial State:** Transparent (on hero) with white text
**Scrolled State (>80px):** Solid background (var(--color-bg) with backdrop-blur: 16px), dark text
**Transition:** Smooth CSS transition, 0.3s ease

**Layout:**
- Left: Logo image (admin-uploaded) OR text fallback "LOKĀL" in Playfair 22px
- Center: Navigation links (Home, About, Destinations, Guides, Stories)
- Right: `"Plan Your Trip"` CTA button — var(--color-primary) background

**Logo Placeholder:**
```jsx
// Navbar.jsx
<div className="logo-area">
  {config.logo?.url 
    ? <img src={config.logo.url} alt="Logo" height={40} />
    : <span className="logo-text">LOKĀL</span>  // Playfair Display
  }
</div>
```
Admin uploads logo → stored in Cloudinary → served via `/api/v1/config` → Zustand store → applied globally

**Mobile Navigation:**
- Hamburger icon (3 lines → X animation on open)
- Full-screen overlay menu (var(--color-bg-dark))
- Links stagger-reveal: GSAP timeline, translateX(-30px)→0 + opacity 0→1, stagger 0.07s
- Bottom of overlay: social icons row

---

## 9. Custom Cursor (Desktop Only — md breakpoint and above)

**Default state:** 12px circle, var(--color-primary), 50% opacity, `mix-blend-mode: multiply`
**Link/button hover:** Expands to 44px, border-only (no fill), 100% opacity
**Image/gallery hover:** 56px circle, filled primary, "EXPLORE" text inside (Syne, 9px, white)
**Drag zones (testimonials):** "DRAG" text, 56px circle
**Guide cards:** "MEET" text
**Map zone:** Custom SVG crosshair/compass icon replaces circle

**Implementation:**
```jsx
// Framer Motion spring for lag effect
const mouseX = useMotionValue(0)
const mouseY = useMotionValue(0)
const springX = useSpring(mouseX, { stiffness: 120, damping: 25 })
const springY = useSpring(mouseY, { stiffness: 120, damping: 25 })
// cursorState from Zustand uiStore — components dispatch state on hover
```
The native cursor is `cursor: none` on the entire website (desktop only).

---

## 10. Mobile Design Specifications

- Minimum touch target: 44×44px (all buttons, links, nav items)
- Swipe gesture support on all carousels
- No horizontal overflow on any page (except intentional sliders with `overflow: hidden` container)
- All GSAP animations on mobile: simplified (no pinned horizontal scrolls, no complex parallax)
- Swiper replaces all pinned panels on mobile (Destinations, Why Local)
- Testimonials: native touch scroll on mobile (overflow-x: auto, -webkit-overflow-scrolling: touch)
- Custom cursor: completely hidden on touch devices (`@media (pointer: coarse)`)
- Font sizes: follow type scale (mobile column in typography table)
- Images: Cloudinary `w_800` variant on mobile, `w_1400` on desktop (via srcset)

---

## 11. Page Transitions (Framer Motion)

```jsx
// PageTransition.jsx
const variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -10 },
}
// duration: 0.4s, ease: [0.16, 1, 0.3, 1]
// Lenis scroll resets to top on route change
// GSAP ScrollTrigger.refresh() called after transition completes
```

---

## 12. Accessibility Design

- Color contrast minimum 4.5:1 for body text, 3:1 for large text (WCAG 2.1 AA)
- All interactive elements have visible `:focus-visible` outline (3px, var(--color-primary), offset 3px)
- Skip-to-content link at top of every page
- All images: descriptive alt text (admin-editable)
- Animated content: `prefers-reduced-motion` media query — all GSAP/Framer Motion animations instant-switch to opacity-only fades at 0.2s, no movement
- Carousel controls: keyboard-navigable (arrow keys)
- Drag slider: also has prev/next buttons as keyboard fallback

---

*End of DESIGN.md*
*Next documents: PRD.md (Product Requirements) | TRD.md (Technical Requirements)*
