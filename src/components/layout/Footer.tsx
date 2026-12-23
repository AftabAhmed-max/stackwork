/* ============================================
   FOOTER
   ============================================ */
import Link from 'next/link'
import Logo from '@/components/ui/Logo'
import { SERVICES, SITE, whatsappLink } from '@/content/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" aria-label="Stackwork home"><Logo /></Link>
            <p>
              Digital solutions for small businesses and startups in India and the Gulf.
              No in-house tech team needed.
            </p>
          </div>

          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages">Pages</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services">Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`/services#${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Get in touch</h2>
            <ul>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noreferrer">WhatsApp {SITE.phone}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-end">
          <span>© {new Date().getFullYear()} Stackwork</span>
          <span>{SITE.regions.join(', ')}</span>
        </div>
      </div>
    </footer>
  )
}
