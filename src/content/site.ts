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
  phone:       '+91 99058 00700',
  whatsapp:    '919905800700',
  instagram:   'https://instagram.com/stackwork.digital',
  city:        'Mumbai, India',
  regions:     ['India', 'UAE', 'Qatar', 'Bahrain', 'Kuwait', 'Saudi Arabia'],
  description: 'Websites, online stores, booking systems and business portals for small businesses in India and the Gulf. Fixed quotes, a free clickable wireframe, and full code ownership.',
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
  image:     string
  /** Which part of the screenshot stays visible when cropped. */
  position?: string
}

export type Service = {
  slug:      string
  title:     string
  /** Short name for tight spaces: hero bars, page navigation. */
  short:     string
  summary:   string
  idealFor:  string
  includes:  string[]
  /** The first project shows in the home hero, the second in the
      home service panels. All three show on the services page. */
  projects:  Project[]
}

export const SERVICES: Service[] = [
  {
    slug:      'websites',
    title:     'Websites & Landing Pages',
    short:     'Websites',
    summary:   'A professional site that loads fast, works on every phone, and that you can update yourself.',
    idealFor:  'Lawyers, restaurants, property agents, clinics, coaches and portfolios. Any business that needs a professional presence without payments or user logins.',
    includes: [
      'Custom Next.js build, fully mobile responsive',
      'Content writing',
      'Content management in Sanity or a custom dashboard, whichever is easier to operate',
      'Free clickable wireframe before we build',
      'Basic on-page SEO: meta tags, sitemap and clean structure',
      'Contact form with email integration',
      'Up to 5 AI-generated images',
      'Two revision rounds',
      'Loom walkthrough on delivery',
      '30 days of free bug fixes',
      'Full source code ownership after payment',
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
    summary:   'A store with cart, secure checkout and an admin dashboard. Payments go straight to your own Razorpay account.',
    idealFor:  'Any business selling products online: boutiques, supermarkets, specialty stores and supplement brands.',
    includes: [
      'Built on Next.js and Supabase',
      'Full product catalogue with cart and secure checkout',
      'Razorpay payments into your own account',
      'Admin dashboard to manage orders',
      'Product management in Sanity or a custom dashboard, whichever is easier',
      'Order confirmation emails',
      'Free clickable wireframe before we build',
      'Three revision rounds',
      'Loom walkthrough on delivery',
      '30 days of free bug fixes',
      'Full source code and database ownership after payment',
    ],
    projects: [
      {
        name:    'Cozy Crochets',
        kind:    'Handmade crochet store',
        summary: 'Catalogue, cart, Razorpay checkout and order emails.',
        url:     'https://cozycrochets.site',
        image:   '/images/projects/cozycrochets.png',
      },
      {
        name:    'DailyBasket',
        kind:    'Online supermarket',
        summary: 'Grocery catalogue, checkout and order tracking.',
        url:     'https://daily-basket-pi.vercel.app',
        image:   '/images/projects/daily-basket.png',
      },
      {
        name:    'StoreOps',
        kind:    'Store back office',
        summary: 'Inventory, orders, analytics and staff management.',
        url:     'https://storeops-rho.vercel.app',
        image:   '/images/projects/storeops.png',
      },
    ],
  },
  {
    slug:      'booking',
    title:     'Booking & Appointment Systems',
    short:     'Booking systems',
    summary:   'Customers pick a slot and book it themselves. You approve or reject from a calendar, and nothing gets double-booked.',
    idealFor:  'Salons, clinics, restaurants and gyms. Any business where customers reserve time or a slot.',
    includes: [
      'Built on Next.js and Supabase',
      'Customer accounts: register, login and password reset',
      'Availability by slot, with double-booking prevention',
      'Admin calendar to approve or reject bookings',
      'Booking confirmation and reminder emails',
      'Razorpay where payments are needed',
      'Free clickable wireframe before we build',
      'Three revision rounds',
      'Loom walkthrough on delivery',
      '30 days of free bug fixes',
      'Full source code and database ownership after payment',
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
    summary:   'A CRM, client portal or internal tool shaped around how your team already works.',
    idealFor:  'Businesses that need a CRM, a client portal where each user sees only their own data, or a custom internal tool.',
    includes: [
      'Built on Next.js and Supabase',
      'Logins with role-based access',
      'Custom dashboards built around your workflow',
      'CRM, client portal or internal business tool',
      'Real-time data and live status tracking',
      'Free clickable wireframe before we build',
      'Three revision rounds',
      'Loom walkthrough on delivery',
      'Full documentation and source code ownership after payment',
    ],
    projects: [
      {
        name:     'Dealwise',
        kind:     'Sales CRM',
        summary:  'Pipeline tracking, multi-role access and a sales dashboard.',
        url:      'https://dealwise-beta.vercel.app/',
        image:    '/images/projects/dealwise.png',
        position: 'top left',
      },
      {
        name:     'PeopleDesk',
        kind:     'HR self-service portal',
        summary:  'Employee data and requests, with access set by role.',
        url:      'https://peopledesk.vercel.app/',
        image:    '/images/projects/peopledesk.png',
        position: 'top left',
      },
      {
        name:     'InsightIQ',
        kind:     'Business intelligence dashboard',
        summary:  'AI-assisted insights, dashboards and reporting.',
        url:      'https://insightiq-jet.vercel.app/',
        image:    '/images/projects/insightiq.png',
        position: 'top left',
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

export const WAYS_TO_WORK = [
  {
    title:  'Start with a free call',
    body:   'We talk through what you need and how it would work, then send a written proposal.',
    points: ['Honest advice on scope', 'A proposal made for your business', 'No obligation to proceed'],
  },
  {
    title:  'Fixed project',
    body:   'A defined scope, timeline and set of deliverables, all agreed in writing. Most work happens this way.',
    points: ['Everything agreed up front', 'Defined milestones', 'Full handover on completion', '30-day post-launch support'],
  },
  {
    title:  'Ongoing changes',
    body:   'For changes, fixes or maintenance outside the scope of a project.',
    points: ['No retainer', 'Pay only for the time used', 'Available on request'],
  },
]

export const FAQ = [
  {
    q: 'How much will my project cost?',
    a: 'It depends on what you need, so we don’t quote before we understand it. After a free discovery call you get a written proposal with one fixed quote for your exact scope, and you decide from there.',
  },
  {
    q: 'Who owns the website when it is finished?',
    a: 'You do. Once payment is complete the full source code is yours, and for stores and booking systems the database is too.',
  },
  {
    q: 'What is the free wireframe?',
    a: 'A clickable preview of your site’s structure and flow. You open it in a browser, click through it and tell us what to change before we start building.',
  },
  {
    q: 'Can I update the site myself?',
    a: 'Yes. Websites and stores come with content management, either in Sanity or a custom dashboard, whichever is easier for you. You also get a recorded walkthrough on delivery.',
  },
  {
    q: 'What happens if something breaks after launch?',
    a: 'Fixed projects include 30 days of post-launch support. After that, you can ask for changes and maintenance whenever you need them, and you pay only for the time used.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes. We work with clients across India, the UAE, Qatar, Bahrain, Kuwait and Saudi Arabia.',
  },
]
