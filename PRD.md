# PRD.md — LOKĀL Travel Website
*Product Requirements Document v1.0*
*Status: Draft | Scope: Home Page + About Page + Admin Panel*

---

## 1. Executive Summary

**Product Name:** LOKĀL (placeholder — client to confirm)
**Product Type:** Marketing + lead-generation travel website
**Primary Language:** English (international audience)
**Tech Stack:** React 18 (Vite) + Node.js/Express + MongoDB
**Current Scope:** Home page, About page, Admin Panel (content + theme + logo management)

**Vision:**
Become the premier digital platform connecting international tourists visiting India's Golden Triangle (Delhi–Agra–Jaipur) with authentic, local-guide-led cultural experiences — going far beyond monument tourism into the living, breathing culture of these cities.

---

## 2. Problem Statement

International tourists visiting the Agra–Jaipur–Delhi triangle spend the majority of their trip at iconic monuments (Taj Mahal, Hawa Mahal, India Gate) while completely missing the living culture that surrounds them — the artisan families, street food ecosystems, hidden bazaars, morning rituals, and neighborhoods that haven't changed in centuries.

No platform currently:
- Focuses specifically and deeply on this geographic triangle
- Emphasizes local-guide-led cultural immersion over monument check-listing
- Provides authentic street-level experiences (bazaars, artisans, food stalls, local neighborhoods, daily rituals)
- Connects tourists with verified, trusted local residents as guides — people who actually live there

The LOKĀL website bridges this gap by presenting the alternative compellingly and directing interested tourists toward booking a local experience.

---

## 3. Goals & Success Metrics

### Business Goals
- Establish brand authority and trust in "authentic India travel" niche
- Generate qualified leads (WhatsApp inquiries, email signups, contact form submissions)
- Build credibility through rich storytelling, guide profiles, and testimonials
- Create a platform that grows — new guides, stories, experiences added over time via admin panel

### User Goals
- International tourist discovers the brand, understands the unique value proposition
- Tourist explores what experiences are available in specific cities
- Tourist gets inspired by stories, guide profiles, and gallery
- Tourist takes action: contacts via WhatsApp, signs up for newsletter, or submits inquiry

### Key Performance Indicators (Target: 90 days post-launch)
| Metric | Target |
|---|---|
| Bounce Rate | < 50% |
| Avg. Session Duration | > 3.5 minutes |
| Scroll Depth (Home) | > 60% of visitors reach testimonials section |
| Contact/Inquiry Conversion | > 3% of unique visitors |
| Newsletter Signup Rate | > 1.5% of visitors |
| Mobile Traffic Handled | > 55% mobile share |
| Page Load (LCP) | < 2.5 seconds on 4G |
| Core Web Vitals | All three green |

---

## 4. Target Audience

### Primary — International Cultural Tourists
- **Age:** 25–60
- **Nationality:** USA, UK, Germany, France, Australia, Japan, South Korea, Canada
- **Travel Style:** Cultural tourism, experiential/slow travel, off-the-beaten-path seekers
- **Budget:** Mid to high (€100–€350 per day travel budget)
- **Trip Context:** First or second India visit, 7–21 day itinerary
- **Booking Behavior:** Researches heavily online, reads reviews, values authenticity
- **Tech Comfort:** High — books flights, hotels, and tours via websites/apps

### Secondary — Indian Diaspora (NRI/Diaspora)
- NRIs returning to India with family, especially children raised abroad
- Wants to show their children the "real" India beyond what textbooks show
- Less familiar with specific local experiences in these cities
- English-fluent, globally-minded

### Tertiary — Domestic Cultural Explorers
- Indians from other cities (Mumbai, Bangalore, Chennai, Kolkata) curious about North India beyond the standard tour
- Younger generation (22–35) seeking "authentic" experiences, not packaged tours

---

## 5. User Personas

### Persona 1 — Sarah Mitchell (Primary)
- **Age:** 34 | **Location:** London, UK | **Occupation:** Freelance travel journalist
- **India Visit:** First time, 12-day trip planned
- **Goals:** Go beyond monuments, document authentic India for her travel blog, find human stories
- **Pain Points:** Generic package tours feel scripted; guide aggregator apps have unverified guides; she can't find local culture beyond tourist circuits in her research
- **How She Finds LOKĀL:** Instagram → article mentions → website
- **What She Needs from the Site:** Trust signals (real guide profiles, testimonials), unique experience types, ability to contact easily
- **Desired Action:** WhatsApp inquiry → book a full-day Delhi lanes + Old City walk

### Persona 2 — Kenji Watanabe (Primary)
- **Age:** 52 | **Location:** Tokyo, Japan | **Occupation:** Architect
- **India Visit:** Third visit — has done the monuments, wants depth
- **Goals:** Understand vernacular architecture, traditional craft communities (block printing, marble inlay), local urban design
- **Pain Points:** Language barrier, can't find guides who understand his specific interests, ends up with generic "history of Mughal architecture" tours
- **How He Finds LOKĀL:** Travel blog recommendation
- **What He Needs from the Site:** Guide specialties clearly listed, ability to see individual guide expertise, past traveler reviews that speak to depth of knowledge
- **Desired Action:** Contact form inquiry with specific interest mentioned → guide match → Agra craft walk

### Persona 3 — Priya Sharma-Mehta (Secondary)
- **Age:** 41 | **Location:** San Jose, California, USA | **Occupation:** Product Manager
- **Context:** Returning to India with husband + two children (8 and 12 years old)
- **Goals:** Give children meaningful India experience, reconnect with family culture, find experiences that bridge generations
- **Pain Points:** Temple tours bore kids; parents want familiar India; hard to find family-friendly local experiences
- **How She Finds LOKĀL:** Facebook group for Indian diaspora families
- **What She Needs from the Site:** Family-friendly experience mentions, warm tone, whatsapp for quick questions
- **Desired Action:** WhatsApp chat → curated family Jaipur day

---

## 6. Feature Requirements

All content-bearing fields are admin-editable via the admin panel unless stated otherwise.

---

### FR-01: HOME PAGE

#### FR-01.1 — Hero Section
- Full-viewport background: admin selects image (upload) or video (Cloudinary URL)
- Background type toggle: `image | video` — admin switchable
- Parallax: 2–3 layered images with different depth values for mouse-move parallax (admin uploads each layer)
- Floating decorative elements: Admin configures count (0–6) and opacity (0–30%)
- Eyebrow label: Single line text, admin-editable
- H1 Headline: Admin-editable, max 8 words (display font)
- Subheadline: Admin-editable, max 20 words
- CTA Primary: Label + URL — admin-editable
- CTA Secondary: Label + URL — admin-editable (can be empty to hide)
- Scroll indicator: Always visible (non-configurable)
- All text: GSAP SplitText animated entrance on page load (cannot be disabled, is core design)

#### FR-01.2 — Ticker / Marquee
- Items array: Admin edits as a comma-separated list of phrases
- Max items: 20
- Speed: Admin-adjustable slider (1–5 scale: slow to fast)
- Background color: inherits from `--color-secondary` (no separate override)

#### FR-01.3 — Manifesto Section
- Background: Always dark (non-configurable for contrast safety)
- Toggle: Admin can show/hide this entire section
- Featured quote: Max 60 words, Playfair italic — admin-editable rich text (bold/italic only)
- Supporting paragraph: Max 120 words — admin-editable
- Stats: Exactly 3 stat blocks. Each: Number (text field), Label (text field). Admin can edit both.

#### FR-01.4 — Golden Triangle Map
- Section title + subtitle: Admin-editable
- Map: Static SVG (not Google Maps, no external API dependency)
- Per city (Delhi, Agra, Jaipur — fixed 3 cities, cannot add/remove):
  - Tooltip line 1: City name (auto)
  - Tooltip highlights: 2 bullet points, admin-editable
  - Guide count: Admin-editable number
- Map animations: Non-configurable (core design element)
- Section toggle: Admin can show/hide section

#### FR-01.5 — Destinations Section
- Fixed 3 destinations: Delhi, Agra, Jaipur — cannot add or remove
- Per destination:
  - Background photo: Admin uploads, stored in Cloudinary
  - Accent color: Admin picks color (defaults to `--color-agra/jaipur/delhi`)
  - Experience bullet 1, 2, 3: Admin-editable (shown on hover desktop, always shown mobile)
  - CTA button label: Admin-editable (e.g., "Explore Agra")
  - CTA button URL: Admin-editable
  - Display order: Admin-reorderable (but realistically Delhi, Agra, Jaipur or Agra, Jaipur, Delhi)
- Mobile Swiper: Automatically activates below md breakpoint

#### FR-01.6 — Local Life Gallery
- Image count: 8–12 images
- Per image: Cloudinary upload, alt text (admin), hover label text (admin), city tag (Admin: Delhi/Agra/Jaipur/General), display order
- Admin can reorder images via drag-and-drop in admin panel
- Admin can toggle individual images active/inactive
- Section title + subtitle: Admin-editable
- Section toggle: Admin can show/hide section

#### FR-01.7 — Why Travel Local Section
- Exactly 4 feature panels (fixed count)
- Per panel:
  - Icon: Admin selects from provided SVG icon library (20 icons)
  - Title: Admin-editable (max 4 words)
  - Description: Admin-editable (max 40 words)
  - Display order: Admin-reorderable
- Section title: Admin-editable
- Section toggle: Admin can show/hide section

#### FR-01.8 — Guides Section (on Home)
- Data source: Pulls from the Guides collection in DB
- Homepage shows: Guides where `featured: true`, ordered by `displayOrder`
- Max shown on homepage: 8 guide cards (Swiper carousel)
- "View All Guides" link: Admin-configurable URL
- Section title + subtitle: Admin-editable
- Individual guide management: Handled in Guides Manager (FR-03.6)

#### FR-01.9 — Travel Stories Section (on Home)
- Data source: Pulls from BlogPosts where `featured: true` AND `published: true`, latest 3
- Section title + subtitle: Admin-editable
- "View All Stories" link: Admin-configurable URL
- If < 3 featured posts exist: show as many as available (min 1 to show section)
- Individual story management: Handled in Stories Manager (FR-03.8)

#### FR-01.10 — Testimonials Section
- Data source: Pulls from Testimonials collection where `published: true`, ordered by `displayOrder`
- Min 3 testimonials to show section (admin should maintain at least 3)
- Section title + subtitle: Admin-editable
- Drag interaction: Always enabled (non-configurable)
- Individual testimonial management: Handled in Testimonials Manager (FR-03.7)

#### FR-01.11 — CTA Section
- Section toggle: Admin can show/hide (should stay ON by default)
- Headline: Admin-editable (max 10 words)
- Subheadline: Admin-editable (max 20 words)
- Button label: Admin-editable
- Button URL: Admin-editable
- WhatsApp number: Admin-editable (with country code, e.g., +91XXXXXXXXXX)
- WhatsApp shows as: `wa.me/{number}` link with "Chat on WhatsApp" label
- Email capture: Email input field. On submit → POST `/api/v1/subscribers`. Shows success toast.
- Particle animation: Always active (non-configurable)

#### FR-01.12 — Footer
- Logo: Same as global site logo (from SiteConfig)
- Tagline: Admin-editable (1 line, max 15 words)
- Social links: Instagram, Facebook, YouTube, WhatsApp — each URL admin-editable, empty = hide icon
- Navigation links: 4 links — each label + URL admin-editable
- City links: Static (Delhi, Agra, Jaipur) — URLs admin-editable
- Newsletter form: Same functionality as CTA email capture, same Subscribers collection
- Copyright text: Admin-editable, default: `"© 2025 LOKĀL. All rights reserved."`
- Privacy Policy + Terms links: URLs admin-editable

---

### FR-02: ABOUT PAGE

#### FR-02.1 — About Hero
- Background image: Admin uploads (stored Cloudinary)
- Title: Admin-editable (Playfair, display)
- Subtitle: Admin-editable (1 line, body-lg)
- Breadcrumb: Auto-generated (`Home > About`)
- Background Hindi-word marquee: Text items admin-editable (comma-separated)

#### FR-02.2 — Our Story (Timeline)
- Section title + subtitle: Admin-editable
- Milestones: Admin CRUD — add, edit, delete, reorder
  - Per milestone: Year (text, e.g., "2021"), Title (H3), Description (max 100 words), Optional image (Cloudinary upload)
  - Min: 2 milestones | Max: 6 milestones
- Timeline animation: Always active (core design)
- Right-side sticky image: If milestone has image → show that image; if not → show about hero image

#### FR-02.3 — Mission & Values
- Background: Always dark (non-configurable for contrast)
- Mission statement: Admin-editable rich text (bold/italic only, max 60 words), Playfair italic
- Values cards: Admin CRUD
  - Per value: Icon (from icon library), Title (max 4 words), Description (max 40 words)
  - Count: 3–4 values

#### FR-02.4 — Team Section
- Section title: Admin-editable
- Toggle: Admin can show/hide entire section
- Team members: Admin CRUD
  - Per member: Photo (Cloudinary upload), Name, Role, Bio (max 80 words)
  - Individual visibility toggle: Admin can show/hide specific member without deleting
  - Display order: Admin-reorderable

#### FR-02.5 — Impact Numbers
- Background: Always `--color-secondary` (deep indigo)
- Exactly 4 counters (admin-editable content, not count)
  - Per counter: Number (numeric), Suffix (text: "+", "k+", "%", etc.), Label (text)
- Count-up animation: Always active

#### FR-02.6 — Press / Partners
- Section title: Admin-editable (`"As Seen In"` or `"Our Partners"`)
- Toggle: Admin can show/hide section
- Logos: Admin CRUD
  - Per logo: Image upload (PNG or SVG), External link URL, Display order, Visible toggle
  - Max 12 logos; min 3 to show section (otherwise section auto-hides)

#### FR-02.7 — About CTA
- Headline: Admin-editable
- Button 1 label + URL: Admin-editable
- WhatsApp number: Same as home CTA (linked from SiteConfig)

---

### FR-03: ADMIN PANEL

#### FR-03.1 — Admin Authentication
- Single admin user (pre-seeded in DB, no self-registration)
- Login: Username + Password (hashed with bcrypt)
- Session: JWT, stored in httpOnly cookie or localStorage
- Token expiry: 24 hours → redirect to login
- Protected: All `/admin/*` routes + all `PUT/POST/DELETE` API endpoints require valid token
- Change password: Admin can change their password from the Settings panel

#### FR-03.2 — Logo Management
- Upload: PNG or SVG, max 2MB
- Preview: Shows current logo and uploaded preview before saving
- Replace: New upload auto-deletes old from Cloudinary
- Remove: Delete current logo → site falls back to text "LOKĀL"
- Display: Logo applied globally (Navbar + Footer) via SiteConfig API

#### FR-03.3 — Theme / Color Management
- Color pickers for all 9 CSS color variables (see DESIGN.md Color System table)
- Live preview: Embedded iframe on the right showing the live website updating as colors are changed
- Save & Apply: On save → DB updated → frontend `siteConfig` query invalidated → colors re-applied
- Reset to Default: One-click restore all colors to defaults (with confirmation dialog)
- Color Presets: 4 preset palettes — click to auto-fill all pickers (admin still must Save & Apply)
- Validation: Colors must be valid hex codes

#### FR-03.4 — Home Page Content Manager
- Organized as collapsible accordion sections (one per home section)
- Each section has its own Save button (saves only that section)
- Unsaved changes indicator: Section header turns amber if unsaved changes exist
- Sections: Hero, Ticker, Manifesto, Map, Destinations, Gallery, Why Local, CTA, Footer

**Hero sub-panel:**
  - Background type: toggle image/video
  - Background upload/URL input
  - Layer uploads (layer 1, 2, 3) with depth value input (1–3)
  - Floating objects: count input (0–6) + opacity slider (0–0.30)
  - Text fields: Eyebrow, Headline, Subheadline, CTA Primary label+URL, CTA Secondary label+URL

**All other sections:** Labeled form fields as specified per FR-01.x

#### FR-03.5 — About Page Content Manager
- Same accordion layout as home page manager
- Sections: Hero, Story, Mission & Values, Team, Impact, Press, CTA
- Timeline milestone CRUD: List view with Add/Edit/Delete/Reorder (drag handle)
- Values CRUD: Same interface
- Team member CRUD: Same interface
- Counter edit: 4 rows, each with Number + Suffix + Label inputs

#### FR-03.6 — Guides Manager
- List view: Shows all guides (active + inactive) in a table
- Columns: Photo thumbnail, Name, City, Specialty, Featured badge, Active toggle, Edit/Delete actions
- Add Guide form: All fields + photo upload
- Edit Guide: Pre-filled form
- Delete: Soft-delete (sets `active: false`) OR hard delete with confirmation
- Featured toggle: Checkmark per guide — featured guides appear on home page carousel
- Display order: Drag-to-reorder on featured guides list (separate reorder UI)
- Filter by city: Tabs — All | Delhi | Agra | Jaipur

#### FR-03.7 — Testimonials Manager
- List view: All testimonials (published + unpublished)
- Columns: Quote snippet, Tourist name, Country, City visited, Published toggle, Edit/Delete
- Add: Full form with all fields + optional photo upload
- Edit: Pre-filled form
- Published toggle: Toggle per testimonial without opening edit form
- Display order: Drag-to-reorder
- Delete: Hard delete with confirmation

#### FR-03.8 — Blog / Stories Manager
- List view: All posts (drafts + published)
- Columns: Thumbnail, Title, Category, City tag, Author, Status badge (Draft/Published), Featured toggle, Edit/Delete
- Rich text editor: TipTap — supports headings, bold, italic, lists, blockquote, images (Cloudinary via upload button within editor), links
- Fields: Title, Slug (auto-generated from title, editable), Excerpt, Content (rich text), Thumbnail upload, Category, City tag, Author, Read time (auto-calculated from word count, shown as estimate), Featured toggle, Publish/Save as Draft
- Publish action: Sets `published: true` + `publishedAt: now()`
- Featured: Appears in home stories section (max 3 featured)

#### FR-03.9 — Gallery Manager
- Grid view: Thumbnails of all gallery images
- Upload: Single or bulk upload (max 12 images, 5MB each, JPG/PNG/WebP)
- Per image: Click to edit → modal with: Alt text input, Hover label input, City tag dropdown, Active toggle
- Delete: Hard delete with confirmation (removes from Cloudinary)
- Reorder: Drag-and-drop grid reorder
- Filter: By city tab

#### FR-03.10 — Newsletter Subscribers
- Table view: Email, Subscribe date, Source (footer/cta/about)
- Search: Filter by email
- Export: Download as CSV button
- Read-only — no add/edit/delete individual subscribers from admin (they unsubscribe themselves)

#### FR-03.11 — Settings Panel
- Sub-sections: Social Links, Contact, Meta/SEO
- **Social Links:** Instagram URL, Facebook URL, YouTube URL, WhatsApp number (with country code)
- **Contact:** WhatsApp number same as above (synced)
- **SEO:** Per-page meta title, meta description, meta keywords (Home, About)
- **Admin Account:** Change password form (current password + new password + confirm)

---

## 7. Content Management — Summary Table

| Content Item | Where Managed | CRUD | Notes |
|---|---|---|---|
| Logo | Admin → Logo Panel | Upload/Remove | PNG/SVG, max 2MB |
| Color Theme | Admin → Theme Panel | Edit | 9 CSS vars + 4 presets |
| Home Hero | Admin → Home Editor | Edit | Image/video upload |
| Home Ticker | Admin → Home Editor | Edit | Comma-separated list |
| Home Manifesto | Admin → Home Editor | Edit | Quote + paragraph + 3 stats |
| Home Map tooltips | Admin → Home Editor | Edit | Per-city content |
| Home Destinations | Admin → Home Editor | Edit | Per-city photo + experiences |
| Home Gallery | Admin → Gallery Manager | Full CRUD | Drag reorder |
| Home Why Local | Admin → Home Editor | Edit | 4 panels, icon + text |
| Home CTA | Admin → Home Editor | Edit | Text + WhatsApp |
| Guides (all) | Admin → Guides Manager | Full CRUD | Featured flag for homepage |
| Testimonials | Admin → Testimonials Manager | Full CRUD | Published toggle |
| Blog Posts | Admin → Stories Manager | Full CRUD | Draft/Published/Featured |
| About Hero | Admin → About Editor | Edit | Image upload |
| About Timeline | Admin → About Editor | Full CRUD | Drag reorder |
| About Values | Admin → About Editor | Full CRUD | Icon + text |
| Team Members | Admin → About Editor | Full CRUD | Visibility toggle |
| Impact Numbers | Admin → About Editor | Edit | 4 counters |
| Press Logos | Admin → About Editor | Full CRUD | Drag reorder |
| Social Links | Admin → Settings | Edit | Per-platform URL |
| SEO Meta | Admin → Settings | Edit | Per-page |
| Subscribers | Admin → Subscribers | View/Export | Read-only |
| Copyright text | Admin → Home Editor (Footer) | Edit | Single text field |

---

## 8. Non-Functional Requirements

### Performance
- LCP < 2.5s on 4G mobile (primary target device)
- FID < 100ms (interaction responsiveness)
- CLS < 0.1 (no layout shift from images loading)
- GSAP animations: 60fps on target devices — use `will-change: transform`, `force3D: true`, avoid layout thrashing
- Image format: WebP (Cloudinary auto-conversion), lazy loaded, responsive srcset (400/800/1200/1600px variants)
- JavaScript bundle: Code-split per route (React lazy + Suspense). GSAP plugins tree-shaken.
- Fonts: Google Fonts with `display: swap`, preconnect, subset to Latin-only

### Accessibility (WCAG 2.1 AA)
- Color contrast: ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI elements
- All images: alt text (admin-editable per image)
- All interactive elements: visible `:focus-visible` ring (3px solid, var(--color-primary))
- Keyboard navigation: Full site navigable without mouse
- Skip-to-content link: Hidden by default, visible on focus, first element in DOM
- ARIA labels: On all icon buttons (social icons, hamburger, carousel prev/next)
- Reduced motion: `@media (prefers-reduced-motion: reduce)` — all GSAP/Framer Motion animations fall back to instant opacity-only transitions

### SEO
- Semantic HTML: Correct h1→h2→h3 hierarchy, section/article/nav/main tags
- Meta tags: title, description, keywords (per-page, admin-editable via Settings)
- Open Graph: og:title, og:description, og:image (hero image) — per page
- Twitter Card: summary_large_image
- Schema.org markup: TouristDestination (Agra/Jaipur/Delhi), LocalBusiness (LOKĀL), TouristAttraction
- Sitemap.xml: Auto-generated (covers /, /about, /guides, /stories, story slugs)
- Robots.txt: Standard (allow all except /admin)

### Security
- Admin panel: JWT auth with httpOnly cookies (or localStorage with XSS mitigation)
- File uploads: Type validation (whitelist: jpg, png, webp, svg), max size enforced both frontend and backend
- Rate limiting: 100 req/min on admin API endpoints, 20 req/min on POST /subscribers
- Input sanitization: All admin-entered HTML content sanitized with DOMPurify before storage
- Environment variables: All secrets in .env, never committed to repo
- CORS: Strict origin whitelist (production frontend URL only)
- HTTPS: Enforced (handled at deployment level — Vercel frontend, Railway/Render backend)

### Browser Support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Mobile: iOS Safari 14+, Chrome Android 90+
- Internet Explorer: Not supported

---

## 9. Out of Scope — v1.0

The following features are explicitly NOT included in this phase:

- Booking or payment system
- Multi-admin roles (only one admin user)
- Multi-language support (English only)
- Guide onboarding portal (guides are added manually by admin)
- User accounts or user-generated reviews
- Interactive booking calendar or availability system
- Trip builder / itinerary planner tool
- Real-time chat with guides on the website
- Mobile app
- Agra/Jaipur/Delhi destination-specific detail pages (only overview in destinations section)
- Individual guide profile pages (guide cards only, no `/guides/[slug]` pages in v1.0)

---

## 10. Constraints & Assumptions

- **Constraint:** Website name not finalized. "LOKĀL" used as placeholder. All text references are admin-editable.
- **Constraint:** Color theme not finalized. Suggested defaults provided. Admin can change via panel.
- **Constraint:** Real guide photos and testimonials may not be available at launch — admin can populate after launch.
- **Assumption:** Admin is a single non-technical user who needs a simple CMS interface.
- **Assumption:** Primary booking/contact channel is WhatsApp, not an online form.
- **Assumption:** Traffic is expected to be majority mobile (> 55%).
- **Assumption:** Cloudinary free tier is sufficient for initial launch; upgrade as media library grows.
- **Assumption:** MongoDB Atlas M0 (free tier) is sufficient for launch; upgrade on growth.

---

## 11. Dependencies

| Dependency | Purpose | Owner |
|---|---|---|
| Cloudinary account | Image storage and CDN | Client to create |
| MongoDB Atlas account | Database | Client to create |
| Domain name | Website URL | Client to register |
| Vercel account | Frontend hosting | Developer |
| Railway or Render account | Backend hosting | Developer |
| Real photos (guides, places, gallery) | Content | Client to provide |
| Final website name / logo | Brand | Client to confirm |
| WhatsApp Business number | Contact channel | Client to provide |

---

*End of PRD.md*
*Next document: TRD.md (Technical Requirements)*
