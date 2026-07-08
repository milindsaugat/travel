# TRD.md — LOKĀL Travel Website
*Technical Requirements Document v1.0*
*Status: Draft | Scope: Home Page + About Page + Admin Panel*

---

## 1. Tech Stack

### Frontend
| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Framework | React | 18.3.x | Core UI framework |
| Build Tool | Vite | 5.x | Dev server + bundler |
| Routing | React Router DOM | 6.x | Client-side routing |
| State (global) | Zustand | 4.x | Site config, auth, UI state |
| Server State | TanStack Query v5 | 5.x | API fetching, caching, invalidation |
| Scroll Animation | GSAP 3 + ScrollTrigger | 3.12.x | Scroll-driven animations, pinning, parallax |
| GSAP Plugins | SplitText, DrawSVG | 3.12.x | Text reveal, SVG line draw (Club GreenSock) |
| UI Animation | Framer Motion | 11.x | Cursor, page transitions, hover states, spring physics |
| Smooth Scroll | Lenis | 1.x | Buttery smooth native scroll replacement |
| UI Components | Material UI (MUI) | 5.x | Admin panel components, form elements |
| Sliders | Swiper.js | 11.x | Guides carousel, mobile destinations |
| Drag Slider | Custom Vanilla JS | — | Testimonials drag-to-scroll with momentum |
| Forms | React Hook Form + Zod | 7.x + 3.x | Admin forms, validation |
| HTTP Client | Axios | 1.x | API requests with interceptors |
| Admin Rich Text | TipTap | 2.x | Blog editor (headings, bold, images, links) |
| Admin Color Picker | react-colorful | latest | Compact color pickers in theme panel |
| Notifications | Sonner | latest | Toast notifications (success, error) |
| Icons (UI) | Lucide React | latest | Admin panel UI icons |
| Drag Reorder | @dnd-kit/core | latest | Admin drag-to-reorder lists |

### Backend
| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Runtime | Node.js | 20.x LTS | Server runtime |
| Framework | Express.js | 4.x | HTTP server, routing, middleware |
| Database | MongoDB | 7.x (Atlas) | Document database |
| ODM | Mongoose | 8.x | Schema, validation, queries |
| Auth | jsonwebtoken + bcrypt | 9.x + 5.x | JWT tokens, password hashing |
| File Upload | Multer | 1.x | Multipart form handling |
| Cloud Storage | Cloudinary Node SDK | 2.x | Image upload, storage, deletion |
| Image Processing | Sharp | 0.33.x | Resize/optimize before Cloudinary upload |
| Validation | Joi | 17.x | Request body validation |
| Rate Limiting | express-rate-limit | 7.x | API rate protection |
| CORS | cors | 2.x | Cross-origin policy |
| Compression | compression | 1.x | Gzip responses |
| Security Headers | helmet | 7.x | HTTP security headers |
| Environment | dotenv | 16.x | Environment variables |
| Logging | morgan | 1.x | HTTP request logging |
| Read Time | reading-time | 1.x | Auto-calculate blog post read time |

### Infrastructure
| Service | Tier | Purpose |
|---|---|---|
| Vercel | Hobby/Pro | Frontend hosting + CDN |
| Railway or Render | Starter | Node.js backend |
| MongoDB Atlas | M0 (Free) → M2 | Database |
| Cloudinary | Free → Paid | Image CDN + storage |

---

## 2. Project Folder Structure

```
lokaal-india/                                  # Root (website name folder)
│
├── frontend/                                  # React app (Vite)
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── sitemap.xml
│   │   ├── robots.txt
│   │   └── noise.svg                          # Grain texture for manifesto bg
│   │
│   ├── src/
│   │   ├── main.jsx                           # Entry: ReactDOM.createRoot
│   │   ├── App.jsx                            # Router + QueryClient + Theme init
│   │   │
│   │   ├── assets/                            # Static fallback assets (used if Cloudinary empty)
│   │   │   ├── hero-banner/
│   │   │   │   ├── hero-1.jpg                 # Default hero background
│   │   │   │   ├── hero-2.jpg
│   │   │   │   ├── hero-layer-fg.png          # Foreground parallax layer (transparent PNG)
│   │   │   │   ├── hero-layer-mid.png         # Midground parallax layer
│   │   │   │   └── hero-mobile.jpg            # Mobile-optimized hero
│   │   │   │
│   │   │   ├── places/
│   │   │   │   ├── agra/
│   │   │   │   │   ├── taj-mahal.jpg
│   │   │   │   │   ├── agra-fort.jpg
│   │   │   │   │   ├── mehtab-bagh.jpg
│   │   │   │   │   └── agra-card-cover.jpg    # Used for destination card default
│   │   │   │   ├── jaipur/
│   │   │   │   │   ├── hawa-mahal.jpg
│   │   │   │   │   ├── city-palace.jpg
│   │   │   │   │   ├── amber-fort.jpg
│   │   │   │   │   └── jaipur-card-cover.jpg
│   │   │   │   └── delhi/
│   │   │   │       ├── india-gate.jpg
│   │   │   │       ├── humayun-tomb.jpg
│   │   │   │       ├── old-delhi-aerial.jpg
│   │   │   │       └── delhi-card-cover.jpg
│   │   │   │
│   │   │   ├── local/
│   │   │   │   ├── agra/
│   │   │   │   │   ├── agra-chai-stall.jpg
│   │   │   │   │   ├── agra-marble-artisan.jpg
│   │   │   │   │   ├── agra-street-food.jpg
│   │   │   │   │   └── agra-morning-ghat.jpg
│   │   │   │   ├── jaipur/
│   │   │   │   │   ├── jaipur-block-print.jpg
│   │   │   │   │   ├── jaipur-bazaar.jpg
│   │   │   │   │   ├── jaipur-puppet-maker.jpg
│   │   │   │   │   └── jaipur-morning-temple.jpg
│   │   │   │   └── delhi/
│   │   │   │       ├── delhi-chandni-chowk.jpg
│   │   │   │       ├── delhi-spice-market.jpg
│   │   │   │       ├── delhi-rickshaw.jpg
│   │   │   │       └── delhi-evening-prayer.jpg
│   │   │   │
│   │   │   ├── icons/                         # SVG icons for Why Local + Values section
│   │   │   │   ├── connection.svg
│   │   │   │   ├── hidden-place.svg
│   │   │   │   ├── food.svg
│   │   │   │   ├── culture.svg
│   │   │   │   ├── guide.svg
│   │   │   │   ├── story.svg
│   │   │   │   └── ... (20 total icons)
│   │   │   │
│   │   │   └── logo-placeholder.svg           # Text-based SVG "LOKĀL" fallback
│   │   │
│   │   ├── components/
│   │   │   │
│   │   │   ├── common/                        # Shared across all pages
│   │   │   │   ├── Navbar.jsx                 # Logo + nav links + CTA + mobile hamburger
│   │   │   │   ├── Footer.jsx                 # 4-col footer
│   │   │   │   ├── CustomCursor.jsx           # Framer Motion cursor with state-based variants
│   │   │   │   ├── SmoothScroll.jsx           # Lenis wrapper (wraps children, sets up rAF loop)
│   │   │   │   ├── PageTransition.jsx         # Framer Motion AnimatePresence wrapper
│   │   │   │   ├── Marquee.jsx                # Reusable infinite ticker (used in ticker + press logos)
│   │   │   │   ├── LazyImage.jsx              # IntersectionObserver lazy load + blur-up placeholder
│   │   │   │   ├── AnimatedText.jsx           # GSAP SplitText wrapper component
│   │   │   │   ├── ScrollReveal.jsx           # Generic GSAP scroll-triggered wrapper for children
│   │   │   │   └── MagneticButton.jsx         # Framer Motion magnetic hover effect wrapper
│   │   │   │
│   │   │   ├── home/
│   │   │   │   ├── HeroSection.jsx            # Parallax layers, floating shapes, SplitText
│   │   │   │   ├── TickerSection.jsx          # Marquee component usage
│   │   │   │   ├── ManifestoSection.jsx       # Dark section, text reveal, count-up stats
│   │   │   │   ├── MapSection.jsx             # Layout wrapper for Triangle Map
│   │   │   │   ├── TriangleMap.jsx            # SVG map with GSAP DrawSVG + tooltips
│   │   │   │   ├── DestinationsSection.jsx    # GSAP pin + horizontal panels (desktop) / Swiper (mobile)
│   │   │   │   ├── LocalLifeGallery.jsx       # Bento grid with parallax + hover
│   │   │   │   ├── WhyLocalSection.jsx        # Pinned panels or vertical stack
│   │   │   │   ├── GuidesSection.jsx          # Swiper coverflow carousel
│   │   │   │   ├── StoriesSection.jsx         # 3-col card grid
│   │   │   │   ├── TestimonialsSection.jsx    # Drag-to-scroll horizontal strip
│   │   │   │   └── CTASection.jsx             # Canvas particles + email form + WhatsApp
│   │   │   │
│   │   │   ├── about/
│   │   │   │   ├── AboutHero.jsx
│   │   │   │   ├── OurStory.jsx               # Timeline with DrawSVG + sticky image
│   │   │   │   ├── MissionValues.jsx          # Dark section, mission quote, value cards
│   │   │   │   ├── TeamSection.jsx            # 3D flip cards or hover-reveal bio
│   │   │   │   ├── ImpactNumbers.jsx          # Count-up counters on dark bg
│   │   │   │   ├── PressSection.jsx           # Logo marquee
│   │   │   │   └── AboutCTA.jsx               # Gradient bg, two buttons
│   │   │   │
│   │   │   └── admin/
│   │   │       ├── layout/
│   │   │       │   ├── AdminLayout.jsx        # Sidebar + TopBar + main content wrapper
│   │   │       │   ├── AdminSidebar.jsx       # Nav menu with section links
│   │   │       │   └── AdminTopBar.jsx        # Page title + user info + logout
│   │   │       │
│   │   │       ├── panels/
│   │   │       │   ├── ThemePanel.jsx         # 9 color pickers + presets + preview iframe
│   │   │       │   ├── LogoPanel.jsx          # Upload, preview, replace, remove
│   │   │       │   ├── HomeEditor.jsx         # Accordion: all home sections
│   │   │       │   ├── AboutEditor.jsx        # Accordion: all about sections
│   │   │       │   ├── GuidesManager.jsx      # Table + add/edit form + reorder
│   │   │       │   ├── TestimonialsManager.jsx
│   │   │       │   ├── StoriesManager.jsx     # Table + TipTap rich text editor
│   │   │       │   ├── GalleryManager.jsx     # Grid + upload + drag reorder
│   │   │       │   └── SubscribersPanel.jsx   # Table + export CSV
│   │   │       │
│   │   │       └── ui/                        # Admin-specific reusable UI
│   │   │           ├── ColorPicker.jsx        # react-colorful wrapper with hex input
│   │   │           ├── ImageUploader.jsx      # Dropzone + preview + Cloudinary upload
│   │   │           ├── DragList.jsx           # @dnd-kit sortable list
│   │   │           ├── IconPicker.jsx         # Grid of SVG icons to select from
│   │   │           └── ConfirmDialog.jsx      # MUI Dialog for delete confirmations
│   │   │
│   │   ├── pages/
│   │   │   ├── HomePage.jsx                   # Assembles all home section components
│   │   │   ├── AboutPage.jsx                  # Assembles all about section components
│   │   │   └── admin/
│   │   │       ├── AdminLogin.jsx             # Login form
│   │   │       └── AdminDashboard.jsx         # Dashboard layout + panel routing
│   │   │
│   │   ├── hooks/
│   │   │   ├── useGSAP.js                     # GSAP init + ScrollTrigger cleanup on unmount
│   │   │   ├── useLenis.js                    # Lenis instance + GSAP ticker integration
│   │   │   ├── useMousePosition.js            # Real-time cursor x/y coordinates
│   │   │   ├── useDragScroll.js               # Vanilla drag + inertia scroll for testimonials
│   │   │   ├── useCountUp.js                  # Number counter animation on viewport enter
│   │   │   ├── useScrollProgress.js           # Page scroll 0–1 progress value
│   │   │   ├── useSiteConfig.js               # Fetch config + apply CSS vars + update Zustand
│   │   │   ├── useInView.js                   # IntersectionObserver wrapper
│   │   │   └── useAdmin.js                    # Admin auth state, login/logout actions
│   │   │
│   │   ├── store/
│   │   │   ├── siteConfigStore.js             # Zustand: { logo, colors } — read by Navbar, Footer
│   │   │   ├── authStore.js                   # Zustand: { token, isAuthenticated, admin }
│   │   │   └── uiStore.js                     # Zustand: { cursorState, isLoading, pageLoaded }
│   │   │
│   │   ├── services/
│   │   │   ├── api.js                         # Axios instance (baseURL, interceptors, auth header)
│   │   │   ├── configService.js               # getConfig(), updateConfig(), uploadLogo(), removeLogo()
│   │   │   ├── homeService.js                 # getHomePage(), updateSection(section, data)
│   │   │   ├── aboutService.js                # getAboutPage(), updateSection(section, data)
│   │   │   ├── guideService.js                # getGuides(), createGuide(), updateGuide(), deleteGuide()
│   │   │   ├── testimonialService.js
│   │   │   ├── storyService.js
│   │   │   ├── galleryService.js
│   │   │   ├── subscriberService.js           # subscribe(email), getAll(), exportCSV()
│   │   │   └── authService.js                 # login(), logout(), verifyToken()
│   │   │
│   │   ├── utils/
│   │   │   ├── gsapAnimations.js              # Named animation presets (revealText, staggerReveal, drawLines, horizontalPin)
│   │   │   ├── applyTheme.js                  # Apply color object as CSS vars to :root
│   │   │   ├── formatDate.js                  # "July 7, 2026" formatter
│   │   │   ├── generateSlug.js                # "My Post Title" → "my-post-title"
│   │   │   └── constants.js                   # CITIES array, ICON_MAP, BREAKPOINTS, DEFAULT_COLORS
│   │   │
│   │   └── styles/
│   │       ├── global.css                     # CSS vars, box-sizing reset, body base, custom cursor global
│   │       ├── animations.css                 # @keyframes: marquee, float, pulse-dot, grain-shift
│   │       └── cursor.css                     # .custom-cursor styles, cursor state variants
│   │
│   ├── index.html
│   ├── vite.config.js
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── index.js                           # Server entry: app.listen + DB connect
│   │   ├── app.js                             # Express setup: middleware chain, route mounting
│   │   │
│   │   ├── models/
│   │   │   ├── SiteConfig.model.js
│   │   │   ├── HomePage.model.js
│   │   │   ├── AboutPage.model.js
│   │   │   ├── Guide.model.js
│   │   │   ├── Testimonial.model.js
│   │   │   ├── BlogPost.model.js
│   │   │   ├── GalleryImage.model.js
│   │   │   ├── Subscriber.model.js
│   │   │   └── Admin.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── config.routes.js               # /api/v1/config
│   │   │   ├── home.routes.js                 # /api/v1/home
│   │   │   ├── about.routes.js                # /api/v1/about
│   │   │   ├── guides.routes.js               # /api/v1/guides + /api/v1/admin/guides
│   │   │   ├── testimonials.routes.js
│   │   │   ├── stories.routes.js
│   │   │   ├── gallery.routes.js
│   │   │   ├── subscribers.routes.js
│   │   │   ├── upload.routes.js               # /api/v1/admin/upload (general purpose)
│   │   │   └── auth.routes.js                 # /api/v1/auth
│   │   │
│   │   ├── controllers/
│   │   │   ├── config.controller.js
│   │   │   ├── home.controller.js
│   │   │   ├── about.controller.js
│   │   │   ├── guides.controller.js
│   │   │   ├── testimonials.controller.js
│   │   │   ├── stories.controller.js
│   │   │   ├── gallery.controller.js
│   │   │   ├── subscribers.controller.js
│   │   │   ├── upload.controller.js
│   │   │   └── auth.controller.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js             # verifyToken — validates JWT, attaches admin to req
│   │   │   ├── upload.middleware.js           # Multer: memoryStorage, 5MB limit, type filter
│   │   │   ├── rateLimit.middleware.js        # Different limiters for auth, admin, public
│   │   │   ├── validate.middleware.js         # Joi schema validation wrapper
│   │   │   └── error.middleware.js            # Global error handler → standard error response
│   │   │
│   │   ├── config/
│   │   │   ├── db.js                          # Mongoose connect with connection caching
│   │   │   ├── cloudinary.js                  # Cloudinary SDK config
│   │   │   └── corsOptions.js                 # CORS whitelist by NODE_ENV
│   │   │
│   │   ├── utils/
│   │   │   ├── responseHelper.js              # sendSuccess(res, data, msg), sendError(res, code, msg)
│   │   │   ├── cloudinaryHelper.js            # uploadToCloudinary(buffer, folder), deleteFromCloudinary(publicId)
│   │   │   ├── imageProcessor.js              # Sharp: resize + convert to WebP before upload
│   │   │   └── csvExport.js                   # Subscribers array → CSV string
│   │   │
│   │   └── seeds/
│   │       ├── admin.seed.js                  # Seeds default admin user (run once on setup)
│   │       ├── siteConfig.seed.js             # Seeds default SiteConfig with all defaults
│   │       ├── homePage.seed.js               # Seeds HomePage with placeholder content
│   │       └── aboutPage.seed.js              # Seeds AboutPage with placeholder content
│   │
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── nodemon.config.json
│
└── README.md                                  # Setup, env vars, seed commands, deploy guide
```

---

## 3. Database Models (MongoDB / Mongoose)

### SiteConfig Model
```js
// Only ONE document ever exists (singleton pattern)
{
  logo: {
    url:       String,        // Cloudinary secure_url
    publicId:  String,        // Cloudinary public_id for deletion
  },
  colors: {
    primary:   { type: String, default: '#E8873A' },
    secondary: { type: String, default: '#1C1B4B' },
    accent:    { type: String, default: '#D4522A' },
    bg:        { type: String, default: '#FAF7F2' },
    bgDark:    { type: String, default: '#0E0D0B' },
    text:      { type: String, default: '#1A1814' },
    textLight: { type: String, default: '#6B6459' },
    agra:      { type: String, default: '#C97B4B' },
    jaipur:    { type: String, default: '#D94F7C' },
    delhi:     { type: String, default: '#3D6FA8' },
  },
  social: {
    instagram: { type: String, default: '' },
    facebook:  { type: String, default: '' },
    youtube:   { type: String, default: '' },
    whatsapp:  { type: String, default: '' },  // Full number with country code
  },
  footer: {
    tagline:   { type: String, default: 'Travel beyond the tourist trail.' },
    copyright: { type: String, default: '© 2025 LOKĀL. All rights reserved.' },
    navLinks: [{
      label: String,
      url:   String,
    }],
  },
  seo: {
    home: {
      title:       { type: String, default: 'LOKĀL — Travel With Your Local Guide' },
      description: String,
      keywords:    String,
    },
    about: {
      title:       { type: String, default: 'About LOKĀL' },
      description: String,
      keywords:    String,
    }
  },
}
```

### HomePage Model
```js
// Singleton document
{
  hero: {
    eyebrow:        String,
    headline:       String,
    subheadline:    String,
    ctaPrimary:  { label: String, url: String },
    ctaSecondary:{ label: String, url: String },
    bgType:      { type: String, enum: ['image', 'video'], default: 'image' },
    bgUrl:          String,        // Cloudinary URL
    bgPublicId:     String,
    layers: [{
      url:      String,
      publicId: String,
      depth:    { type: Number, min: 1, max: 3 },  // 1=fg, 2=mid, 3=bg
    }],
    floatingObjects: {
      enabled:  { type: Boolean, default: true },
      count:    { type: Number, default: 4 },
      opacity:  { type: Number, default: 0.15 },
    },
  },
  ticker: {
    items:  [{ type: String }],     // Array of ticker phrase strings
    speed:  { type: Number, default: 35 },  // CSS animation-duration in seconds
    visible:{ type: Boolean, default: true },
  },
  manifesto: {
    visible:     { type: Boolean, default: true },
    quote:       String,
    supporting:  String,
    stats: [{
      number:  String,
      label:   String,
    }],
  },
  map: {
    visible:      { type: Boolean, default: true },
    sectionTitle: String,
    sectionSub:   String,
    cities: [{
      name:       { type: String, enum: ['Delhi', 'Agra', 'Jaipur'] },
      highlights: [String],         // 2 bullets for tooltip
      guideCount: { type: Number, default: 0 },
    }],
  },
  destinations: [{
    city:        { type: String, enum: ['Delhi', 'Agra', 'Jaipur'] },
    bgImage:     String,
    bgPublicId:  String,
    accentColor: String,            // Overrides --color-{city} if set
    experiences: [String],          // 3 bullet strings
    ctaLabel:    String,
    ctaUrl:      String,
    order:       { type: Number, default: 0 },
  }],
  gallery: {
    visible:     { type: Boolean, default: true },
    sectionTitle:String,
    sectionSub:  String,
    // Individual images managed in GalleryImage collection
  },
  whyLocal: {
    visible:      { type: Boolean, default: true },
    sectionTitle: String,
    panels: [{
      iconName:    String,
      title:       String,
      description: String,
      order:       { type: Number, default: 0 },
    }],
  },
  guides: {
    sectionTitle: String,
    sectionSub:   String,
    viewAllUrl:   String,
    // Guide cards from Guide collection (featured: true)
  },
  stories: {
    sectionTitle: String,
    sectionSub:   String,
    viewAllUrl:   String,
    // Stories from BlogPost collection (featured: true, published: true, latest 3)
  },
  testimonials: {
    sectionTitle: String,
    sectionSub:   String,
    // All from Testimonial collection (published: true)
  },
  cta: {
    visible:      { type: Boolean, default: true },
    headline:     String,
    subheadline:  String,
    buttonLabel:  String,
    buttonUrl:    String,
    // whatsapp from SiteConfig.social.whatsapp
  },
  footer: {
    tagline:    String,   // Duplicated from SiteConfig for direct edit here
    cityLinks: [{
      city:  String,
      url:   String,
    }],
  },
}
```

### AboutPage Model
```js
// Singleton document
{
  hero: {
    title:       String,
    subtitle:    String,
    bgImage:     String,
    bgPublicId:  String,
    marqueeWords:[String],   // Words for the behind-text Hindi marquee
  },
  story: {
    visible:     { type: Boolean, default: true },
    sectionTitle:String,
    sectionSub:  String,
    milestones: [{
      year:        String,
      title:       String,
      description: String,
      image:       String,
      imagePublicId:String,
      order:       { type: Number, default: 0 },
    }],
  },
  mission: {
    statement: String,
    values: [{
      iconName:    String,
      title:       String,
      description: String,
      order:       { type: Number, default: 0 },
    }],
  },
  team: {
    visible:     { type: Boolean, default: true },
    sectionTitle:String,
    members: [{
      name:        String,
      role:        String,
      bio:         String,
      photo:       String,
      photoPublicId:String,
      visible:     { type: Boolean, default: true },
      order:       { type: Number, default: 0 },
    }],
  },
  impact: {
    counters: [{
      number:  { type: Number },
      suffix:  String,
      label:   String,
      order:   { type: Number, default: 0 },
    }],
  },
  press: {
    visible:     { type: Boolean, default: true },
    sectionTitle:String,
    logos: [{
      name:        String,
      logoUrl:     String,
      logoPublicId:String,
      link:        String,
      visible:     { type: Boolean, default: true },
      order:       { type: Number, default: 0 },
    }],
  },
  cta: {
    headline:    String,
    btn1Label:   String,
    btn1Url:     String,
    // whatsapp from SiteConfig
  },
}
```

### Guide Model
```js
{
  name:          { type: String, required: true },
  photo:         String,
  photoPublicId: String,
  city:          { type: String, enum: ['Delhi', 'Agra', 'Jaipur'], required: true },
  specialty:     String,
  languages:     [String],
  yearsExp:      { type: Number, default: 1 },
  rating:        { type: Number, min: 1, max: 5, default: 5 },
  bio:           String,
  featured:      { type: Boolean, default: false },
  displayOrder:  { type: Number, default: 0 },
  active:        { type: Boolean, default: true },
  createdAt:     { type: Date, default: Date.now },
}
```

### Testimonial Model
```js
{
  quote:         { type: String, required: true },
  touristName:   String,
  country:       String,
  countryFlag:   String,     // Emoji: "🇺🇸" OR image URL
  photo:         String,
  photoPublicId: String,
  cityVisited:   { type: String, enum: ['Delhi', 'Agra', 'Jaipur', 'Multiple'] },
  guideName:     String,
  rating:        { type: Number, min: 1, max: 5, default: 5 },
  published:     { type: Boolean, default: true },
  displayOrder:  { type: Number, default: 0 },
  createdAt:     { type: Date, default: Date.now },
}
```

### BlogPost Model
```js
{
  title:         { type: String, required: true },
  slug:          { type: String, unique: true, required: true },
  excerpt:       String,
  content:       String,      // HTML from TipTap editor, sanitized with DOMPurify on save
  thumbnail:     String,
  thumbnailPublicId: String,
  category:      String,      // "Food", "Culture", "Heritage", "Hidden Gems", "People"
  cityTag:       { type: String, enum: ['Delhi', 'Agra', 'Jaipur', 'General'] },
  author:        String,
  readTime:      { type: Number, default: 5 },   // Minutes, auto-calculated from word count
  featured:      { type: Boolean, default: false },
  published:     { type: Boolean, default: false },
  publishedAt:   Date,
  createdAt:     { type: Date, default: Date.now },
  updatedAt:     { type: Date, default: Date.now },
}
```

### GalleryImage Model
```js
{
  imageUrl:      { type: String, required: true },
  publicId:      { type: String, required: true },
  altText:       String,
  hoverLabel:    String,        // Text shown on hover (e.g., "Morning Chai Ritual")
  section:       { type: String, default: 'local-life' },
  city:          { type: String, enum: ['Delhi', 'Agra', 'Jaipur', 'General'] },
  displayOrder:  { type: Number, default: 0 },
  active:        { type: Boolean, default: true },
  createdAt:     { type: Date, default: Date.now },
}
```

### Subscriber Model
```js
{
  email:         { type: String, unique: true, required: true, lowercase: true },
  subscribedAt:  { type: Date, default: Date.now },
  source:        { type: String, enum: ['footer', 'cta', 'about'], default: 'footer' },
}
```

### Admin Model
```js
{
  username:      { type: String, unique: true, required: true },
  email:         String,
  passwordHash:  { type: String, required: true },    // bcrypt hash
  lastLogin:     Date,
  createdAt:     { type: Date, default: Date.now },
}
```

---

## 4. API Endpoints

### Base URL: `/api/v1`

#### 4.1 Public Endpoints (No Auth Required)

```
GET  /config
     → Returns: { logo, colors, social, footer, seo }
     → Used: App.jsx on mount — apply theme CSS vars, set Zustand store

GET  /home
     → Returns: Full HomePage document
     → Includes: populated guide/testimonial/story references
     → Used: HomePage.jsx via TanStack Query

GET  /about
     → Returns: Full AboutPage document
     → Used: AboutPage.jsx via TanStack Query

GET  /guides
     Query params: ?featured=true&city=Agra&active=true
     → Returns: Array of Guide documents

GET  /testimonials
     Query params: ?published=true
     → Returns: Array of Testimonial documents ordered by displayOrder

GET  /stories
     Query params: ?featured=true&published=true&limit=3
     → Returns: Array of BlogPost documents (without content field for list view)

GET  /stories/:slug
     → Returns: Single BlogPost (with full content)

GET  /gallery
     Query params: ?section=local-life&city=Jaipur&active=true
     → Returns: Array of GalleryImage documents ordered by displayOrder

POST /subscribers
     Body: { email: string, source?: 'footer' | 'cta' | 'about' }
     → 201 success | 409 already subscribed | 400 invalid email
     → Rate limited: 5 requests per IP per 15 minutes

GET  /health
     → Returns: { status: 'ok', timestamp: Date.now() }
     → Used: Deployment health checks
```

#### 4.2 Admin Auth Endpoints

```
POST /auth/login
     Body: { username: string, password: string }
     → 200: { token, admin: { username, email } } | 401: invalid credentials
     → Rate limited: 10 attempts per IP per 15 minutes

POST /auth/logout
     Auth: Bearer token
     → 200: { message: 'Logged out' }
     → Note: Client clears token; server-side blacklist optional

GET  /auth/me
     Auth: Bearer token
     → 200: { admin: { username, email, lastLogin } } | 401: invalid/expired
```

#### 4.3 Admin Protected Endpoints (JWT Required)

All admin routes: Header `Authorization: Bearer <token>`

```
# ─── SITE CONFIG ───────────────────────────────────────────────
PUT  /admin/config
     Body: { colors?: {}, social?: {}, footer?: {}, seo?: {} }
     → 200: Updated SiteConfig

POST /admin/config/logo
     Body: multipart/form-data { logo: File }
     → 200: { url, publicId }
     → Validates: type (jpg/png/svg/webp), max 2MB
     → Deletes old logo from Cloudinary before upload

DELETE /admin/config/logo
     → 200: { message: 'Logo removed' }
     → Deletes from Cloudinary, clears logo field in DB

# ─── HOME PAGE ─────────────────────────────────────────────────
PUT  /admin/home/:section
     :section = hero | ticker | manifesto | map | destinations |
                gallery | whyLocal | guides | stories | testimonials | cta | footer
     Body: Section-specific JSON object
     → 200: Updated section data

# ─── ABOUT PAGE ────────────────────────────────────────────────
PUT  /admin/about/:section
     :section = hero | story | mission | team | impact | press | cta
     Body: Section-specific JSON object
     → 200: Updated section data

# ─── GUIDES ────────────────────────────────────────────────────
GET  /admin/guides
     → Returns: All guides (active + inactive)

POST /admin/guides
     Body: multipart/form-data { photo: File, name, city, specialty, languages, yearsExp, rating, bio, featured }
     → 201: Created guide

PUT  /admin/guides/:id
     Body: multipart/form-data (same fields, photo optional — only update if new file sent)
     → 200: Updated guide

DELETE /admin/guides/:id
     → 200: { message: 'Guide deleted' } — hard delete + Cloudinary photo removal

PATCH /admin/guides/:id/toggle-featured
     → 200: { featured: boolean }

PUT  /admin/guides/reorder
     Body: { orderedIds: [string] }      // Array of guide._id in new order
     → 200: { message: 'Reordered' }

# ─── TESTIMONIALS ───────────────────────────────────────────────
GET  /admin/testimonials           → All (published + unpublished)
POST /admin/testimonials           → Create (multipart: optional photo)
PUT  /admin/testimonials/:id       → Update
DELETE /admin/testimonials/:id     → Hard delete
PATCH /admin/testimonials/:id/toggle-published
PUT  /admin/testimonials/reorder   → Body: { orderedIds: [] }

# ─── STORIES / BLOG ─────────────────────────────────────────────
GET  /admin/stories                → All (drafts + published)
POST /admin/stories                → Create (multipart: thumbnail + JSON body)
PUT  /admin/stories/:id            → Update
DELETE /admin/stories/:id          → Hard delete
PATCH /admin/stories/:id/publish   → Toggle published status
PATCH /admin/stories/:id/toggle-featured

# ─── GALLERY ────────────────────────────────────────────────────
GET  /admin/gallery                → All images
POST /admin/gallery                → Upload image (multipart), create GalleryImage doc
PUT  /admin/gallery/:id            → Update altText, hoverLabel, city, active
DELETE /admin/gallery/:id          → Delete doc + Cloudinary image
PUT  /admin/gallery/reorder        → Body: { orderedIds: [] }

# ─── GENERAL UPLOAD ─────────────────────────────────────────────
POST /admin/upload
     Body: multipart/form-data { file: File, folder?: string }
     → 200: { url, publicId }
     → Used by: Hero layers, About milestones, Press logos, Story thumbnails
     → Cloudinary folder: lokaal/{folder} (e.g., lokaal/hero, lokaal/about)

DELETE /admin/upload/:publicId
     → 200: { deleted: true }

# ─── SUBSCRIBERS ────────────────────────────────────────────────
GET  /admin/subscribers
     Query: ?page=1&limit=50&search=email@
     → Paginated subscriber list

GET  /admin/subscribers/export
     → Returns: CSV file download (Content-Disposition: attachment)

# ─── ADMIN SETTINGS ─────────────────────────────────────────────
PUT  /admin/settings/password
     Body: { currentPassword, newPassword, confirmPassword }
     → 200 | 400 (wrong current) | 422 (mismatch)
```

#### 4.4 Standard API Response Format
```js
// Success
{
  "success": true,
  "data": { ... },
  "message": "Optional success message"
}

// Error
{
  "success": false,
  "error": {
    "code": 404,
    "message": "Guide not found"
  }
}
```

---

## 5. Frontend — Component Architecture

### App.jsx
```jsx
// 1. On mount: fetch /api/v1/config via TanStack Query
// 2. On success: applyTheme(colors) to :root CSS vars
// 3. Zustand siteConfigStore updated with logo + colors
// 4. SmoothScroll (Lenis) wraps Router
// 5. CustomCursor renders globally (outside routes)
// 6. AnimatePresence wraps <Routes> for page transitions
// 7. Admin routes are lazy-loaded, wrapped in ProtectedRoute
```

### TanStack Query — Cache Strategy
| Query | staleTime | cacheTime | refetch |
|---|---|---|---|
| siteConfig | 5 min | 30 min | On window focus |
| homePage | 5 min | 30 min | On window focus |
| aboutPage | 5 min | 30 min | On window focus |
| guides | 5 min | 30 min | Never auto |
| testimonials | 5 min | 30 min | Never auto |
| admin queries | 0 (always fresh) | 5 min | After mutations |

### Admin Panel — Route Structure
```
/admin/login                → AdminLogin.jsx (public)
/admin/                     → AdminDashboard.jsx (protected)
  /admin/theme              → ThemePanel
  /admin/logo               → LogoPanel
  /admin/home               → HomeEditor
  /admin/about              → AboutEditor
  /admin/guides             → GuidesManager
  /admin/testimonials       → TestimonialsManager
  /admin/stories            → StoriesManager
  /admin/gallery            → GalleryManager
  /admin/subscribers        → SubscribersPanel
  /admin/settings           → Settings (password change, SEO)
```

---

## 6. Animation Implementation

### 6.1 GSAP Registration & Cleanup Pattern
```js
// hooks/useGSAP.js — safe GSAP + ScrollTrigger with cleanup
import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

// Usage in components:
const ctx = useRef();
useLayoutEffect(() => {
  ctx.current = gsap.context(() => {
    // All GSAP animations here — auto-killed on cleanup
  }, sectionRef);
  return () => ctx.current.revert();  // Cleanup ALL in this context
}, []);
```

### 6.2 Reusable Animation Presets (gsapAnimations.js)
```js
// Text line reveal (hero, manifesto, map)
export const revealLines = (element, config = {}) => {
  const split = new SplitText(element, { type: 'lines' });
  split.lines.forEach(line => {
    const wrapper = document.createElement('div');
    wrapper.style.overflow = 'hidden';
    line.parentNode.insertBefore(wrapper, line);
    wrapper.appendChild(line);
  });
  return gsap.from(split.lines, {
    y: '110%',
    opacity: 0,
    duration: config.duration || 0.9,
    stagger: config.stagger || 0.08,
    ease: config.ease || 'power3.out',
    delay: config.delay || 0,
    scrollTrigger: config.trigger ? {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse',
    } : undefined,
  });
};

// Stagger reveal (gallery cells, story cards, team members)
export const staggerReveal = (elements, trigger, config = {}) => {
  return gsap.from(elements, {
    y: config.y || 50,
    opacity: 0,
    duration: config.duration || 0.7,
    stagger: config.stagger || 0.07,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: trigger,
      start: config.start || 'top 82%',
      toggleActions: 'play none none none',
    }
  });
};

// SVG DrawSVG (map connecting lines, timeline line)
export const drawSVGPaths = (paths, trigger) => {
  return gsap.from(paths, {
    drawSVG: '0%',
    duration: 1.5,
    stagger: 0.35,
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger,
      start: 'top 60%',
    }
  });
};

// Horizontal pin (destinations)
export const createHorizontalPin = (wrapper, container, panelCount) => {
  return gsap.to(container, {
    x: () => -(container.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: wrapper,
      pin: true,
      scrub: 1,
      invalidateOnRefresh: true,
      end: () => `+=${container.scrollWidth - window.innerWidth}`,
    }
  });
};

// Count-up (impact numbers)
export const countUp = (element, target, suffix = '') => {
  const obj = { val: 0 };
  return gsap.to(obj, {
    val: target,
    duration: 1.8,
    ease: 'power2.out',
    onUpdate: () => {
      element.textContent = Math.ceil(obj.val) + suffix;
    },
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      once: true,
    }
  });
};
```

### 6.3 Lenis + GSAP Ticker Integration
```js
// hooks/useLenis.js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance = null;  // Singleton

export const useLenis = () => {
  useEffect(() => {
    if (lenisInstance) lenisInstance.destroy();

    lenisInstance = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      mouseMultiplier: 0.8,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    gsap.ticker.add((time) => {
      lenisInstance.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    lenisInstance.on('scroll', ScrollTrigger.update);

    return () => {
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, []);

  return lenisInstance;
};
```

### 6.4 Mouse Parallax (Hero — Framer Motion)
```js
// HeroSection.jsx
const mouseX = useMotionValue(0);
const mouseY = useMotionValue(0);
const springConfig = { stiffness: 60, damping: 22 };
const x1 = useSpring(mouseX, springConfig);        // Foreground layer ×1
const x2 = useSpring(useTransform(mouseX, v => v * 0.5), springConfig);  // Mid ×0.5
const y1 = useSpring(mouseY, springConfig);
const y2 = useSpring(useTransform(mouseY, v => v * 0.5), springConfig);

const handleMouseMove = useCallback((e) => {
  const { clientX, clientY } = e;
  const cx = (clientX / window.innerWidth - 0.5) * 40;   // ±20px
  const cy = (clientY / window.innerHeight - 0.5) * 30;  // ±15px
  mouseX.set(cx);
  mouseY.set(cy);
}, []);

// Only on desktop (md+):
const isMobile = useMediaQuery('(max-width: 899px)');
// if (isMobile) return — skip parallax handler
```

### 6.5 Drag-to-Scroll with Momentum
```js
// hooks/useDragScroll.js
export const useDragScroll = (ref) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false, startX = 0, scrollLeft = 0;
    let velocity = 0, lastX = 0, animFrame = null;

    const startDrag = (e) => {
      isDown = true;
      el.classList.add('is-dragging');
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      lastX = e.pageX;
      cancelAnimationFrame(animFrame);
    };

    const onDrag = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      velocity = e.pageX - lastX;
      lastX = e.pageX;
      el.scrollLeft = scrollLeft - (x - startX) * 1.2;
    };

    const endDrag = () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('is-dragging');
      // Inertia
      const glide = () => {
        if (Math.abs(velocity) < 0.5) return;
        velocity *= 0.93;
        el.scrollLeft -= velocity;
        animFrame = requestAnimationFrame(glide);
      };
      glide();
    };

    el.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', onDrag);
    window.addEventListener('mouseup', endDrag);

    return () => {
      el.removeEventListener('mousedown', startDrag);
      window.removeEventListener('mousemove', onDrag);
      window.removeEventListener('mouseup', endDrag);
    };
  }, [ref]);
};
```

### 6.6 Swiper Configuration (Guides)
```jsx
// GuidesSection.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

<Swiper
  modules={[EffectCoverflow, Autoplay, Pagination]}
  effect="coverflow"
  coverflowEffect={{
    rotate: 10,
    stretch: 20,
    depth: 150,
    modifier: 1,
    slideShadows: false,
  }}
  grabCursor={true}
  centeredSlides={true}
  slidesPerView="auto"       // Each slide width: 320px (CSS)
  spaceBetween={24}
  loop={true}
  autoplay={{ delay: 3500, disableOnInteraction: true, pauseOnMouseEnter: true }}
  speed={600}
  pagination={{ clickable: true }}
/>
// Inactive slide CSS: opacity: 0.55, scale: 0.88, transition: 0.4s
```

### 6.7 Canvas Particle System (CTA Section)
```js
// CTASection.jsx — useEffect canvas setup
const canvas = canvasRef.current;
const ctx = canvas.getContext('2d');
const particles = Array.from({ length: 100 }, () => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  r: Math.random() * 2 + 1,
}));

const COLOR = getComputedStyle(document.documentElement)
  .getPropertyValue('--color-primary').trim();

const draw = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    // Draw dot
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = COLOR + '55';  // 33% opacity
    ctx.fill();
    // Connect nearby particles
    particles.slice(i + 1).forEach(p2 => {
      const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
      if (dist < 150) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = COLOR + Math.floor((1 - dist / 150) * 40).toString(16).padStart(2, '0');
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    });
  });
  requestAnimationFrame(draw);
};
draw();
```

### 6.8 Magnetic Button (CTA)
```jsx
// MagneticButton.jsx — Framer Motion
const x = useMotionValue(0), y = useMotionValue(0);
const springX = useSpring(x, { stiffness: 200, damping: 20 });
const springY = useSpring(y, { stiffness: 200, damping: 20 });

const handleMouseMove = (e) => {
  const rect = ref.current.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = e.clientX - cx, dy = e.clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist < 80) {
    x.set(dx * 0.35);
    y.set(dy * 0.35);
  }
};
const handleMouseLeave = () => { x.set(0); y.set(0); };
```

---

## 7. Theme System

### CSS Variables (global.css)
```css
:root {
  --color-primary: #E8873A;
  --color-secondary: #1C1B4B;
  --color-accent: #D4522A;
  --color-bg: #FAF7F2;
  --color-bg-dark: #0E0D0B;
  --color-bg-muted: #F0EBE3;
  --color-text: #1A1814;
  --color-text-light: #6B6459;
  --color-text-inverse: #FAF7F2;
  --color-border: #E2D9CE;
  --color-agra: #C97B4B;
  --color-jaipur: #D94F7C;
  --color-delhi: #3D6FA8;
}
```

### Theme Application (App.jsx boot sequence)
```js
// utils/applyTheme.js
export const applyTheme = (colors) => {
  const root = document.documentElement;
  const map = {
    primary: '--color-primary',
    secondary: '--color-secondary',
    accent: '--color-accent',
    bg: '--color-bg',
    bgDark: '--color-bg-dark',
    text: '--color-text',
    textLight: '--color-text-light',
    agra: '--color-agra',
    jaipur: '--color-jaipur',
    delhi: '--color-delhi',
  };
  Object.entries(map).forEach(([key, cssVar]) => {
    if (colors[key]) root.style.setProperty(cssVar, colors[key]);
  });
};
```

### Admin Live Preview (ThemePanel.jsx)
```jsx
// ThemePanel
const [draftColors, setDraftColors] = useState(savedColors);
// iframeRef.current.contentWindow updates CSS vars in real-time via postMessage
// On color picker change → send message to iframe → iframe applies vars → preview updates
// On "Save & Apply" → PUT /admin/config → invalidate 'siteConfig' query → re-fetch → applyTheme
// On "Reset Defaults" → setDraftColors(DEFAULT_COLORS) → (requires Save to persist)
```

---

## 8. Cloudinary Image Pipeline

### Upload Flow (Backend)
```
Frontend file input
  → Axios POST multipart to /admin/upload
    → Multer: buffer in memory (no disk write)
      → Sharp: resize to max 2000px width, convert to WebP, quality 85
        → Cloudinary upload_stream: folder=lokaal/{subfolder}
          → Returns: { secure_url, public_id, width, height }
            → Store in MongoDB
              → Return URL + publicId to frontend
```

### Cloudinary Transformations (Frontend srcset)
```js
// LazyImage.jsx
const cloudinaryUrl = (baseUrl, width) =>
  baseUrl.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);

// srcset usage
<img
  src={cloudinaryUrl(imageUrl, 800)}
  srcSet={`
    ${cloudinaryUrl(imageUrl, 400)} 400w,
    ${cloudinaryUrl(imageUrl, 800)} 800w,
    ${cloudinaryUrl(imageUrl, 1200)} 1200w,
    ${cloudinaryUrl(imageUrl, 1600)} 1600w
  `}
  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
  alt={altText}
  loading="lazy"
/>
```

---

## 9. Responsive Breakpoints

Aligned with MUI v5 default breakpoints:

| Breakpoint | Width | Behavior Changes |
|---|---|---|
| `xs` | 0px+ | 4-col grid, single-col layouts, no pinned scroll |
| `sm` | 600px+ | 4-col, Swiper carousels for all horizontal scrollers |
| `md` | 900px+ | 8-col, custom cursor enabled, GSAP mouse parallax enabled |
| `lg` | 1200px+ | 12-col, horizontal pin enabled for destinations + why-local |
| `xl` | 1536px+ | Max-width 1440px content centered |

**Mobile-specific overrides:**
- GSAP pinned horizontal scroll: `md+` only → replaced by Swiper on `<md`
- Custom cursor: hidden on `@media (pointer: coarse)` (touch devices)
- Mouse parallax: disabled on `<md`
- Lenis `smoothTouch: false` → native iOS scroll on mobile
- Canvas particles: disabled on `<md` for performance (simple gradient bg instead)

---

## 10. Performance Targets & Implementation

| Target | Strategy |
|---|---|
| LCP < 2.5s | Hero image: preloaded (`<link rel="preload">`), Cloudinary q_auto,f_auto |
| FID < 100ms | GSAP runs on rAF only; no synchronous scroll listeners |
| CLS < 0.1 | All images: width + height attributes set; placeholder boxes sized before load |
| Bundle size | React lazy + Suspense per route; GSAP tree-shaken; MUI modular imports |
| 60fps animations | `will-change: transform` on all GSAP targets; `force3D: true` globally |
| Font loading | `display: swap`; preconnect to fonts.googleapis.com; Latin subset only |
| API responses | Mongoose `.lean()` on all GET queries; response compression (gzip) |
| Image count | Lazy load all below-fold; only hero preloaded; srcset responsive variants |

---

## 11. Security Implementation

```js
// Backend app.js
app.use(helmet());                          // Secure HTTP headers
app.use(cors(corsOptions));                 // Strict origin whitelist
app.use(compression());                    // Gzip all responses
app.use(express.json({ limit: '10kb' }));  // Prevent large payload attacks

// auth.middleware.js
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ success: false, error: 'Invalid or expired token' });
  }
};

// upload.middleware.js — type whitelist
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
  allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Invalid file type'), false);
};

// Content sanitization (stories.controller.js)
import DOMPurify from 'isomorphic-dompurify';
const cleanContent = DOMPurify.sanitize(req.body.content, {
  ALLOWED_TAGS: ['p', 'h2', 'h3', 'strong', 'em', 'ul', 'ol', 'li', 'blockquote', 'a', 'img', 'br'],
  ALLOWED_ATTR: ['href', 'src', 'alt', 'target'],
});
```

---

## 12. Environment Variables

```env
# ── FRONTEND (frontend/.env) ──────────────────────
VITE_API_URL=http://localhost:5000/api/v1
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name

# ── BACKEND (backend/.env) ────────────────────────
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/lokaal?retryWrites=true&w=majority

# Auth
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
JWT_EXPIRES_IN=24h

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin Seed (used only during initial setup, remove after)
ADMIN_DEFAULT_USERNAME=admin
ADMIN_DEFAULT_PASSWORD=ChangeMe@123

# CORS
FRONTEND_URL=http://localhost:5173   # dev
# FRONTEND_URL=https://yourdomain.com   # production
```

---

## 13. Seed Commands & Initial Setup

```bash
# 1. Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 2. Configure .env files (both frontend and backend)

# 3. Seed initial data (run once)
cd backend
node src/seeds/admin.seed.js         # Creates admin user
node src/seeds/siteConfig.seed.js    # Default theme + social links
node src/seeds/homePage.seed.js      # Placeholder home content
node src/seeds/aboutPage.seed.js     # Placeholder about content

# 4. Start development
# Terminal 1:
cd backend && npm run dev            # nodemon on port 5000
# Terminal 2:
cd frontend && npm run dev           # Vite on port 5173

# 5. Admin panel access
# http://localhost:5173/admin/login
# Username: admin | Password: ChangeMe@123 (change immediately after first login)
```

---

## 14. Deployment Configuration

### Frontend (Vercel)
```json
// frontend/vercel.json
{
  "rewrites": [{ "source": "/((?!api).*)", "destination": "/" }],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

### Backend (Railway or Render)
- Environment: Node.js 20
- Start command: `node src/index.js`
- Health check URL: `/api/v1/health`
- Auto-deploy: On push to `main` branch
- Environment variables: Set via Railway/Render dashboard

### MongoDB Atlas
- Cluster: M0 (Free) for launch → M2 ($9/mo) on growth
- IP Access List: Railway/Render outbound IPs + local dev IP
- Database user: `lokaal-app` (readWrite on `lokaal` DB only)

### Cloudinary
- Upload preset: `lokaal-uploads` (unsigned, for direct browser upload if needed)
- Folder structure:
  ```
  lokaal/
  ├── logo/
  ├── hero/
  ├── hero-layers/
  ├── places/
  ├── local/
  ├── guides/
  ├── testimonials/
  ├── stories/
  ├── gallery/
  ├── about/
  └── press/
  ```

---

*End of TRD.md*
*Reference: DESIGN.md (visual system) | PRD.md (product requirements)*
