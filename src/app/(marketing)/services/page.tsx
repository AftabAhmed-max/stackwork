/* ============================================
   SERVICES PAGE
   ============================================ */
import type { Metadata } from 'next'
import ServiceSection from '@/components/sections/services/ServiceSection'
import WaysToWork     from '@/components/sections/services/WaysToWork'
import BrandKit       from '@/components/sections/services/BrandKit'
import Faq            from '@/components/sections/services/Faq'
import Closing        from '@/components/sections/Closing'
import JsonLd         from '@/components/ui/JsonLd'
import { FAQ, SERVICES } from '@/content/site'

export const metadata: Metadata = {
  title:       'Services',
  description: 'Websites, online stores, booking systems and business portals. See what is included in each and open live projects.',
  alternates:  { canonical: '/services' },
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
      <section className="page-head">
        <div className="wrap">
          <h1>What we build, and what you get</h1>
          <p className="lede" style={{ color: 'var(--on-navy)' }}>
            Every project below is live. Open it, click around, and judge the work for yourself.
          </p>
        </div>
      </section>

      <nav className="jump" aria-label="Services">
        <ul className="wrap">
          {SERVICES.map((s) => <li key={s.slug}><a href={`#${s.slug}`}>{s.short}</a></li>)}
        </ul>
      </nav>

      {SERVICES.map((s, i) => (
        <ServiceSection key={s.slug} service={s} tone={i % 2 ? 'paper' : 'white'} />
      ))}

      <WaysToWork />
      <BrandKit />
      <Faq />
      <Closing
        title="Not sure which one you need?"
        body="Book a free discovery call and we’ll tell you what your business needs, and what it doesn’t."
      />
      <JsonLd data={faqData} />
    </>
  )
}
