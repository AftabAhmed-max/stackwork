/* ============================================
   SERVICE SCREEN — one service, one full screen
   Text and trust points on one side, the service at
   work on the other. Content: src/content/site.ts
   ============================================ */
import Link from 'next/link'
import type { ReactNode } from 'react'
import ServiceStage from './ServiceStage'
import type { Service } from '@/content/site'

export default function ServiceScreen({ service, scene, children }: { service: Service; scene: ReactNode; children?: ReactNode }) {
  return (
    <>
    <div className="service-screen band-white">
      <div className="wrap">
        <div className="screen-text">
          <h2>{service.title}</h2>
          <p className="lede soft">{service.summary}</p>
          <ul className="ticks">
            {service.points.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link href={`/contact?service=${service.slug}`} className="btn btn-primary">Get a quote for this</Link>
        </div>
        <ServiceStage projects={service.projects}>{scene}</ServiceStage>
      </div>
    </div>
    {children}
    </>
  )
}
