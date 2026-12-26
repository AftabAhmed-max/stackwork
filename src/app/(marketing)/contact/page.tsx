/* ============================================
   CONTACT PAGE
   ============================================ */
import { Suspense } from 'react'
import type { Metadata } from 'next'
import ContactForm from '@/components/sections/contact/ContactForm'
import { SITE, whatsappLink } from '@/content/site'

export const metadata: Metadata = {
  title:       'Get a free quote',
  description: 'Tell Stackwork what you need in three quick questions. We reply within 24 hours.',
  alternates:  { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <section className="band-navy contact-page">
      <div className="wrap contact">
        <div className="contact-head">
          <h1>Get a free quote</h1>
          <p className="lede soft">Three quick questions. We reply within 24 hours.</p>
        </div>

        {/* Suspense: the form reads ?service= from the URL in the browser. */}
        <Suspense fallback={<div className="ask" />}>
          <ContactForm />
        </Suspense>

        <aside className="contact-side">
          <div>
            <h2>What happens next</h2>
            <ol className="next">
              <li>We read your request and reply within 24 hours.</li>
              <li>We set up a discovery call to understand what you need.</li>
            </ol>
          </div>
          <div>
            <h2>Prefer to talk?</h2>
            <a
              href={whatsappLink('Hi Stackwork, I would like to talk about a project.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Message us on WhatsApp
            </a>
            <dl>
              <div><dt>WhatsApp</dt><dd>{SITE.phone}</dd></div>
              <div><dt>Email</dt><dd><a className="text-link" href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>Based in</dt><dd>{SITE.location}</dd></div>
            </dl>
          </div>
        </aside>
      </div>
    </section>
  )
}
