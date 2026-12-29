/* ============================================
   SERVICE STAGE
   One big screen that shows the service at work.
   Pointing at a project below it swaps the scene for
   the real website. With a mouse or keyboard, a click
   opens the live site. On touch the first tap shows it
   here and the second one opens it.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import PlayInView from '@/components/ui/PlayInView'
import ProjectPreview, { ProjectMark } from '@/components/ui/ProjectPreview'
import type { Project } from '@/content/site'

export default function ServiceStage({ projects, children }: { projects: Project[]; children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null)

  /* Load the big pictures as the section comes near, so they are ready on hover. */
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect() }
    }, { rootMargin: '400px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const onClick = (e: MouseEvent, name: string) => {
    if (active === name) return
    e.preventDefault()
    setActive(name)
  }

  return (
    <div className="stage-side" ref={ref} onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}>
      <PlayInView className="sv-show">
        <div className="sv-scene" data-away={active !== null}>{children}</div>
        {projects.map((p) => (
          <a
            key={p.name} className="sv-site" data-on={active === p.name}
            href={p.url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true"
          >
            {near && <ProjectPreview project={p} eager sizes="(max-width: 960px) 92vw, 700px" />}
            <span className="sv-open"><span>{p.kind}</span><b>Open it live</b></span>
          </a>
        ))}
      </PlayInView>

      <ul className="picks-row">
        {projects.map((p) => (
          <li key={p.name}>
            <a
              href={p.url} target="_blank" rel="noreferrer" data-on={active === p.name}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(p.name)}
              onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(p.name)}
              onClick={(e) => onClick(e, p.name)}
            >
              <span className="picks-thumb"><ProjectMark project={p} /></span>
              <span><b>{p.name}</b><small>{p.kind}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
