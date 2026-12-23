/* ============================================
   CONTACT PAGE
   ============================================ */
import { Suspense } from 'react'
import type { Metadata } from 'next'
import ContactForm from '@/components/sections/contact/ContactForm'
import { SITE, whatsappLink } from '@/content/site'

export const metadata: Metadata = {
  title:       'Get a free quote',
  description: 'Tell Stackwork about your business and what you need. We reply within 24 hours and send a written proposal with a fixed price.',
  alternates:  { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Get a free quote</h1>
          <p className="lede" style={{ color: 'var(--on-navy)' }}>
            Tell us about your business and what you need. We reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="band band-paper">
        <div className="wrap contact">
          {/* Suspense: the form reads ?service= from the URL in the browser. */}
          <Suspense fallback={<div style={{ minHeight: 760 }} />}>
            <ContactForm />
          </Suspense>

          <aside>
            <div className="aside-block">
              <h2>Prefer to talk?</h2>
              <a
                href={whatsappLink('Hi Stackwork, I would like to talk about a project.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-navy"
              >
                Message us on WhatsApp
              </a>
              <dl>
                <dt>WhatsApp</dt>
                <dd>{SITE.phone}</dd>
                <dt>Email</dt>
                <dd><a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
                <dt>Based in</dt>
                <dd>{SITE.city}</dd>
              </dl>
            </div>

            <div className="aside-block">
              <h2>What happens next</h2>
              <ol className="next">
                <li>We read your request and reply within 24 hours.</li>
                <li>We set up a free discovery call to understand what you need.</li>
                <li>You get a written proposal with a timeline and a fixed price.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
