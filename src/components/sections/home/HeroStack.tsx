/* ============================================
   HERO STACK
   The logo's stepped bars, one per service. Pick a
   bar and it moves to the front and opens to show a
   real project. The others keep their order behind.
   ============================================ */
'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { SERVICES } from '@/content/site'

/* Back to front. The last one is open. */
const START = SERVICES.map((s) => s.slug).reverse()

export default function HeroStack() {
  const [order, setOrder] = useState(START)
  const bringForward = (slug: string) =>
    setOrder((prev) => [...prev.filter((s) => s !== slug), slug])

  return (
    <div className="stack">
      {[...SERVICES].reverse().map((service) => {
        const pos     = order.indexOf(service.slug)
        const front   = pos === order.length - 1
        const project = service.projects[0]

        return (
          <div
            key={service.slug}
            className="stack-layer"
            data-pos={pos}
            style={{ '--pos': pos } as CSSProperties}
          >
            <button
              type="button"
              className="stack-bar"
              aria-expanded={front}
              aria-controls={`stack-${service.slug}`}
              onClick={() => bringForward(service.slug)}
            >
              <span className="stack-name">{service.short}</span>
              <span className="stack-note">{project.name}</span>
            </button>

            <div id={`stack-${service.slug}`} className="stack-body">
              <div>
                <div className="stack-shot">
                  <Image
                    src={project.image}
                    alt={`${project.name}: ${project.kind.toLowerCase()} built by Stackwork`}
                    fill
                    preload={service.slug === 'websites'}
                    sizes="(max-width: 960px) 92vw, 600px"
                    style={{ objectPosition: project.position ?? 'top' }}
                  />
                </div>
                <div className="stack-foot">
                  <div>
                    <strong>{project.kind}</strong>
                    <span>{project.summary}</span>
                  </div>
                  <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
                    Open it live
                  </a>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
