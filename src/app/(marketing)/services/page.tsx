/* ============================================
   SERVICES PAGE
   ============================================ */
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import ServiceTabs    from '@/components/sections/services/ServiceTabs'
import ServiceScreen  from '@/components/sections/services/ServiceScreen'
import WebsiteScene   from '@/components/sections/services/WebsiteScene'
import StoreScene     from '@/components/sections/services/StoreScene'
import BookingScene   from '@/components/sections/services/BookingScene'
import PortalScene    from '@/components/sections/services/PortalScene'
import TryWebsite     from '@/components/sections/services/TryWebsite'
import TryStore       from '@/components/sections/services/TryStore'
import TryBooking     from '@/components/sections/services/TryBooking'
import TryPortal      from '@/components/sections/services/TryPortal'
import Faq            from '@/components/sections/services/Faq'
import Closing        from '@/components/sections/Closing'
import JsonLd         from '@/components/ui/JsonLd'
import { FAQ, SERVICES } from '@/content/site'

export const metadata: Metadata = {
  title:       'Services',
  description: 'Websites, online stores, booking systems and business portals. See what is included in each and open live projects.',
  alternates:  { canonical: '/services' },
}

/* The animation for each service, by its slug in site.ts. */
const SCENES: Record<string, ReactNode> = {
  'websites':         <WebsiteScene />,
  'ecommerce':        <StoreScene />,
  'booking':          <BookingScene />,
  'business-systems': <PortalScene />,
}

/* The "try it yourself" part under each one. */
const TRY: Record<string, ReactNode> = {
  'websites':         <TryWebsite />,
  'ecommerce':        <TryStore />,
  'booking':          <TryBooking />,
  'business-systems': <TryPortal />,
}

const faqData = {
  '@context': 'https://schema.org',
  '@type':    'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name:    f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <h1 className="sr-only">What Stackwork builds</h1>

      <ServiceTabs
        tabs={SERVICES.map((s) => ({
          slug:   s.slug,
          label:  s.short,
          screen: <ServiceScreen service={s} scene={SCENES[s.slug]}>{TRY[s.slug]}</ServiceScreen>,
        }))}
      />

      <Faq />
      <Closing
        title="Not sure which one you need?"
        body="Book a free discovery call and we’ll tell you what your business needs, and what it doesn’t."
      />
      <JsonLd data={faqData} />
    </>
  )
}
