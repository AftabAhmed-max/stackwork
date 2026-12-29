/* ============================================
   SITE CONTENT — single source of truth
   Every marketing page reads services,
   projects and contact details from this file.
   Change something here and it updates everywhere:
   home, services, footer, contact form, SEO data.
   ============================================ */

export const SITE = {
  name:        'Stackwork',
  url:         'https://stackworkhq.com',
  email:       'stackworkhq@gmail.com',
  phone:       '+965 9691 2218',
  whatsapp:    '96596912218',
  instagram:   'https://instagram.com/stackwork.digital',
  linkedin:    'https://www.linkedin.com/in/aftabahmed-dev',
  location:    'Kuwait',
  regions:     ['Kuwait', 'UAE', 'India'],
  description: 'Websites, online stores, booking systems and business portals for small businesses in Kuwait, the UAE and India. Fixed quotes, a free clickable wireframe, and full code ownership.',
} as const

/** WhatsApp link, optionally with the first message already typed. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export type Project = {
  name:      string
  kind:      string
  summary:   string
  url:       string
  /** A screenshot. Leave out for apps with an animated preview
      (components/ui/ProjectPreview.tsx). */
  image?:    string
  /** Which part of the screenshot stays visible when cropped. */
  position?: string
}

export type Service = {
  slug:      string
  title:     string
  /** Short name for tight spaces: hero bars, page navigation. */
  short:     string
  summary:   string
  /** Three or four short promises in plain words. No technical terms. */
  points:    string[]
  /** The first project shows in the home hero, the second in the
      home service panels. All three show on the services page. */
  projects:  Project[]
}

export const SERVICES: Service[] = [
  {
    slug:      'websites',
    title:     'Websites & Landing Pages',
    short:     'Websites',
    summary:   'A professional site that opens fast, looks right on every phone, and is easy to update yourself.',
    points: [
      'See a free preview before we build anything',
      'We write the words for you',
      '30 days of free fixes after launch',
      'Once it’s paid for, it’s fully yours',
    ],
    projects: [
      {
        name:    'Meridian Properties',
        kind:    'Real estate portal',
        summary: 'Property listings, search filters and lead capture.',
        url:     'https://meridian-properties-eta.vercel.app/',
        image:   '/images/projects/meridian.png',
      },
      {
        name:    'Oliver Wren',
        kind:    'Luxury fashion atelier',
        summary: 'Collections and appointment booking for a bespoke atelier.',
        url:     'https://wren-seven-flax.vercel.app/',
        image:   '/images/projects/wren.png',
      },
      {
        name:    'Atelier Noir',
        kind:    'Interior and furniture studio',
        summary: 'Studio portfolio with an enquiry flow.',
        url:     'https://atelier-noir-pi.vercel.app/',
        image:   '/images/projects/atelier-noir.png',
      },
    ],
  },
  {
    slug:      'ecommerce',
    title:     'E-commerce Stores',
    short:     'Online stores',
    summary:   'A shop that stays open day and night. Customers order and pay online, and you see it all in one place.',
    points: [
      'See a free preview before we build anything',
      'Online payments set up for your country',
      'You add products and see every order yourself',
      '30 days of free fixes after launch',
    ],
    projects: [
      {
        name:    'Cozy Crochets',
        kind:    'Handmade crochet store',
        summary: 'Catalogue, cart, online checkout and order emails.',
        url:     'https://cozycrochets.site',
        image:   '/images/projects/cozycrochets.png',
      },
      {
        name:    'DailyBasket',
        kind:    'Online supermarket',
        summary: 'Grocery catalogue, checkout and order tracking.',
        url:     'https://daily-basket-pi.vercel.app',
      },
      {
        name:    'StoreOps',
        kind:    'Store back office',
        summary: 'Inventory, orders, analytics and staff management.',
        url:     'https://storeops-rho.vercel.app',
      },
    ],
  },
  {
    slug:      'booking',
    title:     'Booking & Appointment Systems',
    short:     'Booking systems',
    summary:   'Customers pick a slot and book it themselves. You approve or reject from a calendar, and nothing gets double-booked.',
    points: [
      'See a free preview before we build anything',
      'Two customers can never book the same slot',
      'Customers get a confirmation and a reminder',
      '30 days of free fixes after launch',
    ],
    projects: [
      {
        name:    'Maison Céleste',
        kind:    'Boutique hotel reservations',
        summary: 'Room booking, availability and a guest portal.',
        url:     'https://maison-celeste.vercel.app/',
        image:   '/images/projects/maison-celeste.png',
      },
      {
        name:    'Sèvres & Co.',
        kind:    'Luxury salon booking',
        summary: 'Service browsing, specialist selection and online booking.',
        url:     'https://sevres.vercel.app',
        image:   '/images/projects/sevres.png',
      },
      {
        name:    'Ember & Ash',
        kind:    'Restaurant reservations',
        summary: 'Table reservations by time slot, plus the menu.',
        url:     'https://ember-ash-zeta.vercel.app/',
        image:   '/images/projects/ember-ash.png',
      },
    ],
  },
  {
    slug:      'business-systems',
    title:     'Business Systems & Portals',
    short:     'Business portals',
    summary:   'One place for your customers, your team and your daily work, instead of scattered sheets and chats.',
    points: [
      'See a free preview before we build anything',
      'Built around how your team already works',
      'Each person sees only what they should',
      '30 days of free fixes after launch',
    ],
    projects: [
      {
        name:     'Dealwise',
        kind:     'Sales CRM',
        summary:  'Pipeline tracking, multi-role access and a sales dashboard.',
        url:      'https://dealwise-beta.vercel.app/',
      },
      {
        name:     'PeopleDesk',
        kind:     'HR self-service portal',
        summary:  'Employee data and requests, with access set by role.',
        url:      'https://peopledesk.vercel.app/',
      },
      {
        name:     'InsightIQ',
        kind:     'Business intelligence dashboard',
        summary:  'AI-assisted insights, dashboards and reporting.',
        url:      'https://insightiq-jet.vercel.app/',
      },
    ],
  },
]

export const PROCESS = [
  { title: 'Discovery', body: 'A free call about your business, your goals and what success looks like.' },
  { title: 'Proposal',  body: 'A written scope, a timeline and a fixed price.' },
  { title: 'Build',     body: 'You approve the wireframe, then we design and develop with regular check-ins.' },
  { title: 'Review',    body: 'You test everything. We refine it within your revision rounds.' },
  { title: 'Launch',    body: 'We go live, record a walkthrough for you, and stay available for support.' },
]

/* What clients really worry about, answered the way Aftab would in a chat. */
export const FAQ = [
  { q: 'How much will it cost?', a: 'It depends on what you need, so I won’t guess. Tell me about your business and you get a written proposal with one fixed price. No surprises later.' },
  { q: 'How long will it take?', a: 'A simple website is much quicker than a booking system. Your proposal has a clear timeline in it, and you see that before you agree to anything.' },
  { q: 'What if I don’t like the design?', a: 'You see a free preview first. Click through it and tell me what to change. Nothing gets built until you’re happy with it.' },
  { q: 'I’m not good with computers. Can I manage it?', a: 'Yes. You change text, pictures and products on one simple page. I also record a video that shows you exactly how, so you can watch it again anytime.' },
  { q: 'What do you need from me to start?', a: 'Your logo and photos if you have them, and a few words about what you do. Don’t have them yet? Start anyway and we’ll sort it out together.' },
  { q: 'Will I have to pay you every month?', a: 'No, there’s no monthly contract with us. Your web address and a few services have their own small fees, and I’ll tell you about those before you decide.' },
  { q: 'Is it really mine at the end?', a: 'Completely. Once it’s paid for, the website and everything in it belong to you. You are never locked in with us.' },
  { q: 'What if something breaks after launch?', a: 'Message me. For the first 30 days, fixes are free. After that you only pay for the time a change takes.' },
  { q: 'I already have a website. Can you help?', a: 'Yes. Send me the link and I’ll tell you honestly if it needs a few fixes or a fresh start.' },
]
