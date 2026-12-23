/* ============================================
   ABOUT PAGE
   ============================================ */
import type { Metadata } from 'next'
import Image from 'next/image'
import Closing from '@/components/sections/Closing'

export const metadata: Metadata = {
  title:       'About',
  description: 'Stackwork was started by Aftab Ahmed to give small and medium businesses the kind of digital systems large companies take for granted.',
  alternates:  { canonical: '/about' },
}

const values = [
  { title: 'Clarity over complexity',     body: 'What we deliver is easy to understand, easy to use and easy to hand over. No black boxes and no lock-in.' },
  { title: 'The same standard every time', body: 'A small budget changes the scope of a project, not the care that goes into it.' },
  { title: 'Judged after launch',         body: 'What matters is how your business does once the site is live, so we stay available after delivery.' },
  { title: 'Built for daily use',         body: 'The people running these systems own restaurants and manage clinics. They shouldn’t need a tech background to use one.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Good systems shouldn’t be only for big companies</h1>
          <p className="lede" style={{ color: 'var(--on-navy)' }}>
            Stackwork helps small and medium businesses build a real digital presence, sell and
            take bookings online, and compete at a higher level.
          </p>
        </div>
      </section>

      <section className="band band-white">
        <div className="wrap founder">
          <figure>
            <div className="portrait">
              <Image
                src="/images/founder-avatar.png"
                alt="Aftab Ahmed"
                fill
                preload
                sizes="(max-width: 860px) 320px, 420px"
              />
            </div>
            <figcaption>
              <strong>Aftab Ahmed</strong>
              <span className="soft">Founder, Stackwork</span>
            </figcaption>
          </figure>

          <div className="founder-text">
            <h2>Why I started Stackwork</h2>
            <p className="soft">
              I kept seeing the same problem: businesses with real potential, held back by bad
              websites, clunky systems, and no proper way to sell or take bookings online. I build
              the things that fix that.
            </p>
            <p className="soft">
              My background spans enterprise data systems at Kuwait Oil Company and analytics work
              at Talent500. That taught me what good digital infrastructure looks like, and how
              rarely small businesses get access to it. Stackwork exists to change that.
            </p>
            <dl className="facts">
              <dt className="soft">Education</dt>
              <dd>BSc Computer Science, University of Mumbai</dd>
              <dt className="soft">Before Stackwork</dt>
              <dd>Kuwait Oil Company, Talent500</dd>
              <dt className="soft">Builds with</dt>
              <dd>Next.js and Supabase</dd>
              <dt className="soft">Works with</dt>
              <dd>Clients in India and the Gulf</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="band band-paper">
        <div className="wrap">
          <div className="intro"><h2>What we hold ourselves to</h2></div>
          <div className="values">
            {values.map((v) => (
              <div key={v.title}>
                <h3>{v.title}</h3>
                <p className="soft">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Closing
        title="Have something in mind?"
        body="Tell us about your business on a free call. If you don’t need us, we’ll say so."
      />
    </>
  )
}
