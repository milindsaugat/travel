/* ============================================================
   LOKĀL — Site Content
   Editable content config (stand-in for the admin CMS / API).
   Swap these values or wire to /api/v1/* later without touching
   component markup.
   ============================================================ */

export const siteConfig = {
  brand: 'LOKĀL',
  tagline: 'Travel beyond the tourist trail.',
  copyright: `© ${new Date().getFullYear()} LOKĀL. All rights reserved.`,
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    whatsapp: '919999999999', // full number, no +
  },
  nav: [
    { label: 'Home', url: '/' },
    { label: 'About', url: '/about' },
    { label: 'Destinations', url: '/#destinations' },
    { label: 'Guides', url: '/#guides' },
    { label: 'Stories', url: '/#stories' },
  ],
};

/* ---------- HOME ---------- */
export const home = {
  hero: {
    eyebrow: 'The Golden Triangle • Local Experience',
    headline: ['Travel With', 'Your Local Guide'],
    subheadline:
      'We take you past the monuments and into the living culture of India.',
    ctaPrimary: { label: 'Begin Your Journey', url: '/#destinations' },
    ctaSecondary: { label: 'Watch Our Story', url: '/about' },
    bgImages: [
      '/assets/hero/1.jpg',
      '/assets/hero/2.jpg',
      '/assets/hero/3.jpg',
      '/assets/hero/4.jpg',
    ],
    floating: { enabled: true, count: 4, opacity: 0.15 },
  },

  ticker: {
    items: [
      'AGRA', 'TAJ MAHAL', 'JAIPUR', 'HAWA MAHAL', 'DELHI',
      'OLD DELHI LANES', 'LOCAL CHAI', 'STREET FOOD', 'HIDDEN BAZAARS',
      'LIVING CULTURE', 'REAL INDIA',
    ],
    speed: 35,
  },

  manifesto: {
    eyebrow: 'Why we exist',
    quote:
      "We don't take you to the Taj Mahal. We take you to the family that's lived in its shadow for four hundred years.",
    supporting:
      'The most meaningful travel happens between the monuments — in the alleys Google Maps skips and the conversations no translation app can replicate.',
    stats: [
      { number: '12+', label: 'Verified Local Guides' },
      { number: '3', label: 'Cities, Thousands of Stories' },
      { number: '100+', label: 'Unique Local Experiences' },
    ],
  },

  map: {
    eyebrow: 'The Route',
    title: 'The Golden Triangle',
    body: [
      'Three cities, one unforgettable loop. Delhi’s imperial layers, Agra’s Mughal romance, and Jaipur’s rose-pink bazaars form India’s most travelled circuit.',
      'We walk it differently — through the people who call these lanes home.',
    ],
    cities: [
      { name: 'Delhi', highlights: ['Old Delhi food lanes', 'Sufi evening qawwali'], guideCount: 5 },
      { name: 'Agra', highlights: ['Marble inlay artisans', 'Sunrise at Mehtab Bagh'], guideCount: 3 },
      { name: 'Jaipur', highlights: ['Block-print workshops', 'Pink City bazaars'], guideCount: 4 },
    ],
  },

  destinations: [
    {
      city: 'Delhi',
      accent: 'var(--color-delhi)',
      bgImage: '/assets/places/delhi/1.jpg',
      experiences: [
        'Chandni Chowk at dawn — before the crowds',
        'Spice market rooftops of Khari Baoli',
        'Evening prayers at Nizamuddin Dargah',
      ],
      ctaLabel: 'Explore Delhi',
    },
    {
      city: 'Agra',
      accent: 'var(--color-agra)',
      bgImage: '/assets/places/agra/1.jpg',
      experiences: [
        'Marble inlay with third-generation artisans',
        'Mehtab Bagh sunrise across the river',
        'Mughlai kitchens locals actually eat in',
      ],
      ctaLabel: 'Explore Agra',
    },
    {
      city: 'Jaipur',
      accent: 'var(--color-jaipur)',
      bgImage: '/assets/places/jaipur/1.jpg',
      experiences: [
        'Hand block-printing in Sanganer',
        'Hidden havelis behind the bazaar walls',
        'Puppet makers of the old city',
      ],
      ctaLabel: 'Explore Jaipur',
    },
  ],

  gallery: {
    eyebrow: 'Local Life',
    title: 'The India Between the Landmarks',
    sub: 'Morning rituals, working hands, and the quiet corners a guidebook never sends you.',
    images: [
      { src: '/assets/local/delhi/1.jpg', label: 'Old Delhi Lanes', city: 'Delhi', size: 'lg' },
      { src: '/assets/local/agra/1.jpg', label: 'Marble Artisan', city: 'Agra', size: 'md' },
      { src: '/assets/local/jaipur/1.jpg', label: 'Block Print Ritual', city: 'Jaipur', size: 'md' },
      { src: '/assets/local/delhi/2.jpg', label: 'Spice Market', city: 'Delhi', size: 'sm' },
      { src: '/assets/local/jaipur/2.jpg', label: 'Pink City Bazaar', city: 'Jaipur', size: 'sm' },
      { src: '/assets/local/agra/2.jpg', label: 'Morning Chai', city: 'Agra', size: 'lg' },
      { src: '/assets/local/delhi/3.jpg', label: 'Rickshaw Hour', city: 'Delhi', size: 'md' },
      { src: '/assets/local/jaipur/3.jpg', label: 'Puppet Maker', city: 'Jaipur', size: 'md' },
    ],
  },

  whyLocal: {
    eyebrow: 'Why Travel Local',
    title: 'Four Reasons It’s Different',
    panels: [
      {
        icon: 'connection',
        title: 'Real Connections',
        description:
          'Meet the families, shopkeepers, and artisans whose daily lives unfold in the same lanes your guidebook skips.',
      },
      {
        icon: 'hidden',
        title: 'Hidden Places',
        description:
          'Streets that don’t exist on Google Maps. Courtyards behind locked gates that open for those who know to ask.',
      },
      {
        icon: 'food',
        title: 'Living Food',
        description:
          'Not restaurant food. The dal your guide’s mother makes, the chai from the stall that’s been there since 1962.',
      },
      {
        icon: 'culture',
        title: 'Living Culture',
        description:
          'Festivals, morning rituals, evening prayers — the rhythms of a city that continue whether tourists are watching or not.',
      },
    ],
  },

  guides: {
    eyebrow: 'Your Guides',
    title: 'The People Behind the Experience',
    sub: 'Not tour operators. Residents who’ve spent their whole lives in these lanes.',
    list: [
      { name: 'Imran Khan', city: 'Delhi', accent: 'var(--color-delhi)', specialty: 'Old Delhi food & Sufi heritage', languages: 'EN · HI', rating: 5, photo: '/assets/local/delhi/4.jpg' },
      { name: 'Rukhsana Begum', city: 'Agra', accent: 'var(--color-agra)', specialty: 'Marble craft & Mughal kitchens', languages: 'EN · HI', rating: 5, photo: '/assets/local/agra/4.jpg' },
      { name: 'Vikram Singh', city: 'Jaipur', accent: 'var(--color-jaipur)', specialty: 'Block printing & old-city havelis', languages: 'EN · FR · HI', rating: 5, photo: '/assets/local/jaipur/4.jpg' },
      { name: 'Aisha Sayed', city: 'Delhi', accent: 'var(--color-delhi)', specialty: 'Bazaars & women-led kitchens', languages: 'EN · HI', rating: 5, photo: '/assets/local/delhi/5.jpg' },
      { name: 'Deepak Sharma', city: 'Agra', accent: 'var(--color-agra)', specialty: 'Riverside dawns & artisan walks', languages: 'EN · DE · HI', rating: 5, photo: '/assets/local/agra/5.jpg' },
      { name: 'Meera Rathore', city: 'Jaipur', accent: 'var(--color-jaipur)', specialty: 'Textiles, puppets & folk music', languages: 'EN · HI', rating: 5, photo: '/assets/local/jaipur/5.jpg' },
    ],
  },

  stories: {
    eyebrow: 'Travel Stories',
    title: 'From the Streets We’ve Walked',
    list: [
      { title: 'The Chai Stall That Outlived Three Empires', category: 'Delhi • Food', excerpt: 'A single kettle in Chandni Chowk has poured since 1947. We spent a morning behind the counter.', thumb: '/assets/local/delhi/6.jpg', author: 'Imran Khan', date: 'June 2026', read: 5, accent: 'var(--color-delhi)' },
      { title: 'Inlaying Marble the Way Shah Jahan’s Men Did', category: 'Agra • Craft', excerpt: 'Rukhsana’s family has set semi-precious stone for six generations. The tools haven’t changed.', thumb: '/assets/local/agra/6.jpg', author: 'Rukhsana Begum', date: 'May 2026', read: 7, accent: 'var(--color-agra)' },
      { title: 'Behind Jaipur’s Pink Walls', category: 'Jaipur • Hidden Gems', excerpt: 'The bazaars everyone photographs hide courtyards almost no traveller ever sees. Here’s how in.', thumb: '/assets/local/jaipur/6.jpg', author: 'Vikram Singh', date: 'May 2026', read: 6, accent: 'var(--color-jaipur)' },
    ],
  },

  testimonials: {
    eyebrow: 'Travelers Say',
    title: 'Real Words, Real Journeys',
    list: [
      { quote: 'I’ve been to Delhi twice before. This was the first time I felt like I’d actually met the city, not just photographed it.', name: 'Sarah Mitchell', country: 'United Kingdom', guide: 'Imran Khan', photo: '/assets/local/delhi/1.jpg' },
      { quote: 'As an architect, I finally understood the craft — because Rukhsana’s family has been doing it for two hundred years, and she showed me their hands at work.', name: 'Kenji Watanabe', country: 'Japan', guide: 'Rukhsana Begum', photo: '/assets/local/agra/2.jpg' },
      { quote: 'My kids were bored of temples by day two. Meera turned Jaipur into a treasure hunt they still talk about back home.', name: 'Priya Sharma-Mehta', country: 'United States', guide: 'Meera Rathore', photo: '/assets/local/jaipur/2.jpg' },
      { quote: 'No script, no rushing between sights. Just a friend who happened to know every doorway worth stopping at.', name: 'Lukas Weber', country: 'Germany', guide: 'Deepak Sharma', photo: '/assets/local/agra/3.jpg' },
      { quote: 'The food alone was worth the trip. Places I’d never have found, let alone dared to try, alone.', name: 'Chloé Bernard', country: 'France', guide: 'Vikram Singh', photo: '/assets/local/jaipur/3.jpg' },
    ],
  },

  cta: {
    eyebrow: 'Ready?',
    headline: 'See the India No Tour Package Shows You',
    sub: 'Local stories, hidden places, and a guide who lives there — straight to your inbox.',
    buttonLabel: 'Join Us',
  },
};

/* ---------- ABOUT ---------- */
export const about = {
  hero: {
    eyebrow: 'Our Story',
    title: 'We Believe in the Space Between Monuments',
    subtitle: 'How three friends turned a frustration into a way of travelling.',
    bgImage: '/assets/places/jaipur/2.jpg',
    marqueeWords: ['SATHI', 'SAFAR', 'DESI', 'LOCAL', 'GALI', 'BAZAAR'],
  },

  story: {
    eyebrow: 'How it began',
    title: 'From a Missed Turn to a Movement',
    sub: 'A few of the moments that shaped LOKĀL.',
    milestones: [
      { year: '2021', title: 'A Wrong Turn in Old Delhi', description: 'A missed lane led to a chai stall, a two-hour conversation, and the realisation that the best of India lives off the itinerary.', image: '/assets/local/delhi/2.jpg' },
      { year: '2022', title: 'The First Ten Guides', description: 'We found residents who loved their cities and knew them block by block, and asked them to simply share what they already lived.', image: '/assets/local/agra/2.jpg' },
      { year: '2023', title: 'Three Cities, One Circuit', description: 'Delhi, Agra, and Jaipur came together into a single, unhurried way of seeing the Golden Triangle.', image: '/assets/local/jaipur/2.jpg' },
      { year: '2026', title: 'Thousands of Stories Later', description: 'Hundreds of travellers, dozens of guides, and a growing library of the small, human moments that make a place real.', image: '/assets/places/agra/2.jpg' },
    ],
  },

  mission: {
    statement:
      'We believe the most meaningful travel happens between monuments, in the alleys that Google Maps hasn’t indexed and conversations that no translation app can replicate.',
    values: [
      { icon: 'connection', title: 'Authenticity First', description: 'We never stage a moment. If it isn’t how the city actually lives, it isn’t part of the experience.', accent: 'var(--color-agra)' },
      { icon: 'guide', title: 'Locals, Fairly Paid', description: 'Every guide is a resident earning a fair, direct share — travel that gives back to the lanes it walks.', accent: 'var(--color-jaipur)' },
      { icon: 'culture', title: 'Slow & Intentional', description: 'Fewer sights, deeper time. We’d rather you truly know one lane than glance at ten.', accent: 'var(--color-delhi)' },
      { icon: 'hidden', title: 'Respect the Everyday', description: 'These are living neighbourhoods, not sets. We move as guests, quietly and with care.', accent: 'var(--color-primary)' },
    ],
  },

  team: {
    eyebrow: 'Who we are',
    title: 'The Team',
    members: [
      { name: 'Arjun Mehta', role: 'Founder', bio: 'Grew up between Delhi’s two halves. Believes a city is best learned on foot, with someone who loves it.', photo: '/assets/local/delhi/3.jpg' },
      { name: 'Fatima Sheikh', role: 'Head of Guides', bio: 'Spent a decade documenting artisan communities across Agra before helping build the guide network.', photo: '/assets/local/agra/3.jpg' },
      { name: 'Rohan Kapoor', role: 'Experiences', bio: 'Designs each route around people, not landmarks. Once walked all of Jaipur’s old city in a single day.', photo: '/assets/local/jaipur/3.jpg' },
    ],
  },

  impact: {
    counters: [
      { number: 12, suffix: '+', label: 'Verified Local Guides' },
      { number: 3, suffix: '', label: 'Golden Triangle Cities' },
      { number: 100, suffix: '+', label: 'Unique Experiences' },
      { number: 500, suffix: '+', label: 'Happy Travelers' },
    ],
  },

  press: {
    eyebrow: 'As Seen In',
    logos: ['Wanderlust', 'The Local Edit', 'Slow Travel Co.', 'Nomad Weekly', 'Culture Trip', 'Passage'],
  },

  cta: {
    headline: 'Travel With Us',
    sub: 'Tell us what you’re curious about. We’ll match you with the guide who lives it.',
  },
};
