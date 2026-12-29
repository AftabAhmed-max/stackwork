/* ============================================
   SERVICE PANELS
   Four panels side by side. Pointing at one (or
   tabbing to it) opens it wide; clicking goes to
   that service. On small screens they simply stack.
   ============================================ */
'use client'

import { useState } from 'react'
import Link from 'next/link'
import ProjectPreview from '@/components/ui/ProjectPreview'
import { SERVICES } from '@/content/site'

export default function ServicePanels() {
  const [active, setActive] = useState(SERVICES[0].slug)

  return (
    <section className="band band-paper fit">
      <div className="wrap">
        <div className="intro wide">
          <h2>Four things we build for small businesses</h2>
        </div>

        <div className="panels">
          {SERVICES.map((s) => {
            const project = s.projects[1]
            return (
              <Link
                key={s.slug}
                href={`/services#${s.slug}`}
                className="panel"
                data-active={active === s.slug}
                onMouseEnter={() => setActive(s.slug)}
                onFocus={() => setActive(s.slug)}
              >
                <div className="panel-shot">
                  <div>
                    <ProjectPreview project={project} sizes="(max-width: 700px) 92vw, 640px" />
                  </div>
                </div>
                <div className="panel-text">
                  <h3>{s.short}</h3>
                  <p>{s.summary} <b>See what’s included</b></p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
