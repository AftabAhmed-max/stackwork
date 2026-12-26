/* ============================================
   HERO STACK
   The logo's stepped bars, one per service. Rest the
   mouse on a bar (or tap it) and it moves to the front
   and opens to show a real project. The others keep
   their order behind.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { SERVICES } from '@/content/site'

/* Back to front. The last one is open. */
const START = SERVICES.map((s) => s.slug).reverse()

const SETTLE = 120  // ms the mouse must be nearly still on a bar
const LINGER = 300  // ms on one bar that count as interest, even while moving

export default function HeroStack() {
  const [order, setOrder] = useState(START)
  const bringForward = (slug: string) =>
    setOrder((prev) => [...prev.filter((s) => s !== slug), slug])

  /* Hover. The bars move when one opens, so another bar lands under the
     mouse. `used` is the strip of screen that was just hovered: nothing
     opens from it again until the mouse has left it. Passing over bars on
     the way to the open card does nothing, only settling on one does. */
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const aim   = useRef({ slug: '', x: 0, y: 0, since: 0 })
  const used  = useRef<{ top: number; bottom: number; at: number } | null>(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const cancel = () => { clearTimeout(timer.current); aim.current.slug = '' }

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    if (used.current && (e.clientY < used.current.top || e.clientY > used.current.bottom)) used.current = null

    const bar  = (e.target as Element).closest<HTMLElement>('.stack-bar')
    const slug = bar?.dataset.slug
    if (!bar || !slug || used.current || bar.ariaExpanded === 'true') { cancel(); return }

    const now  = e.timeStamp
    const same = aim.current.slug === slug
    if (same && Math.hypot(e.clientX - aim.current.x, e.clientY - aim.current.y) < 4) return

    aim.current = { slug, x: e.clientX, y: e.clientY, since: same ? aim.current.since : now }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      const { top, bottom } = bar.getBoundingClientRect()
      used.current = { top: top - 4, bottom: bottom + 4, at: performance.now() }
      aim.current.slug = ''
      bringForward(slug)
    }, Math.max(0, Math.min(SETTLE, LINGER - (now - aim.current.since))))
  }

  const onLeave = () => { cancel(); used.current = null }

  /* Someone who hovers and then clicks out of habit would hit the bar that
     just moved in. Ignore that click. */
  const onClick = (e: MouseEvent, slug: string) => {
    cancel()
    if (e.detail > 0 && used.current && e.timeStamp - used.current.at < 1000) return
    bringForward(slug)
  }

  return (
    <div className="stack" onPointerMove={onMove} onPointerLeave={onLeave}>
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
              data-slug={service.slug}
              aria-expanded={front}
              aria-controls={`stack-${service.slug}`}
              onClick={(e) => onClick(e, service.slug)}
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
