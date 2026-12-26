/* ============================================
   ABOUT PAGE
   ============================================ */
import type { Metadata } from 'next'
import Closing      from '@/components/sections/Closing'
import FounderScene from '@/components/sections/about/FounderScene'
import Promises     from '@/components/sections/about/Promises'
import WorkShowcase from '@/components/sections/about/WorkShowcase'

export const metadata: Metadata = {
  title:       'About',
  description: 'Stackwork is run by Aftab Ahmed, a software developer in Kuwait who plans, designs, builds and tests every project himself.',
  alternates:  { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="page-head about-top">
        <div className="wrap about-head">
          <div>
            <h1>You work directly with the person who builds it</h1>
            <p className="lede" style={{ color: 'var(--on-navy)' }}>
              I’m Aftab Ahmed, a software developer in Kuwait. I plan, design, build and test every
              Stackwork project myself. No account managers, no handoffs.
            </p>
          </div>
          <FounderScene />
        </div>
      </section>

      <WorkShowcase />
      <Promises />

      <Closing
        title="Have something in mind?"
        body="Tell me about your business on a free call. If you don’t need a new system, I’ll say so."
      />
    </>
  )
}
