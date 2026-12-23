/* ============================================
   HOME PAGE
   ============================================ */
import type { Metadata } from 'next'
import Hero          from '@/components/sections/home/Hero'
import ServicePanels from '@/components/sections/home/ServicePanels'
import Problems      from '@/components/sections/home/Problems'
import WireframeDemo from '@/components/sections/WireframeDemo'
import Process       from '@/components/sections/Process'
import Closing       from '@/components/sections/Closing'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePanels />
      <WireframeDemo />
      <Problems />
      <Process />
      <Closing
        title="Tell us what your business needs"
        body="We reply within 24 hours, talk it through on a free call, and send you a written proposal with a fixed price."
      />
    </>
  )
}
