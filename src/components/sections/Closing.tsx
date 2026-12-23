/* ============================================
   CLOSING — last call to action on each page
   ============================================ */
import Link from 'next/link'
import { whatsappLink } from '@/content/site'

export default function Closing({ title, body }: { title: string; body: string }) {
  return (
    <section className="band band-orange">
      <div className="wrap closing-grid">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="actions">
          <Link href="/contact" className="btn btn-navy">Get a free quote</Link>
          <a
            href={whatsappLink('Hi Stackwork, I would like to talk about a project.')}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
