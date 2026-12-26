/* ============================================
   HOME HERO
   ============================================ */
import Link from 'next/link'
import { whatsappLink } from '@/content/site'
import HeroStack from './HeroStack'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>Get the website. Skip the tech team.</h1>
          <p className="lede" style={{ color: 'var(--on-navy)' }}>
            Stackwork builds websites, online stores, booking systems and business portals for
            small businesses in Kuwait, the UAE and India. You see a free clickable wireframe
            first, and you own the code at the end.
          </p>
          <div className="actions">
            <Link href="/contact" className="btn btn-primary">Get a free quote</Link>
            <a
              href={whatsappLink('Hi Stackwork, I would like to talk about a project.')}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Message us on WhatsApp
            </a>
          </div>
        </div>
        <HeroStack />
      </div>
    </section>
  )
}
