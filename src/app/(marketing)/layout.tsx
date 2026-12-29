/* ============================================
   MARKETING ROOT LAYOUT
   Wraps the public site (/, /services, /about,
   /contact). The portal at /portal has its own
   root layout and shares none of this.
   ============================================ */
import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import './site.css'
import './previews.css'
import './try.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import JsonLd from '@/components/ui/JsonLd'
import { SERVICES, SITE } from '@/content/site'

const syne = Syne({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-heading',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default:  'Stackwork: websites, stores and booking systems for small businesses',
    template: '%s | Stackwork',
  },
  description: SITE.description,
  icons:       { icon: '/favicon.svg' },
  openGraph:   { type: 'website', siteName: SITE.name, locale: 'en_IN' },
  twitter:     { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  width:        'device-width',
  initialScale: 1,
  themeColor:   '#0D1B3E',
}

const business = {
  '@context':  'https://schema.org',
  '@type':     'ProfessionalService',
  name:        SITE.name,
  url:         SITE.url,
  description: SITE.description,
  email:       SITE.email,
  telephone:   SITE.phone.replace(/\s/g, ''),
  address:     { '@type': 'PostalAddress', addressCountry: 'KW' },
  areaServed:  SITE.regions,
  sameAs:      [SITE.instagram, SITE.linkedin],
  makesOffer:  SERVICES.map((s) => ({
    '@type':     'Offer',
    itemOffered: { '@type': 'Service', name: s.title, description: s.summary },
  })),
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={business} />
        <GoogleAnalytics gaId="G-ENQGC2VQ0V" />
      </body>
    </html>
  )
}
