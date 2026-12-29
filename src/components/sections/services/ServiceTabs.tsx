/* ============================================
   SERVICE TABS
   One service on screen at a time. The highlight
   glides between tabs and the screens slide with it.
   The open tab lives in the address (/services#booking),
   so links from other pages open the right one.
   ============================================ */
'use client'

import { useEffect, useRef, useSyncExternalStore, type KeyboardEvent, type ReactNode } from 'react'
import { useGlide } from '@/components/ui/useGlide'

type Tab = { slug: string; label: string; screen: ReactNode }

const CHANGED = 'service-tab'
const listen = (cb: () => void) => {
  const events = ['hashchange', 'popstate', CHANGED]
  events.forEach((e) => window.addEventListener(e, cb))
  return () => events.forEach((e) => window.removeEventListener(e, cb))
}

export default function ServiceTabs({ tabs }: { tabs: Tab[] }) {
  const slug   = useSyncExternalStore(listen, () => location.hash.slice(1), () => '')
  const active = Math.max(0, tabs.findIndex((t) => t.slug === slug))

  const boxRef  = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const pillRef = useGlide('[role=tab]', active)

  /* On phones the row scrolls sideways: keep the open tab in the middle. */
  useEffect(() => {
    const list = listRef.current, tab = list?.querySelectorAll<HTMLElement>('[role=tab]')[active]
    if (list && tab) list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  const open = (i: number, focus = false) => {
    history.replaceState(null, '', `#${tabs[i].slug}`)
    window.dispatchEvent(new Event(CHANGED))
    if (focus) listRef.current?.querySelectorAll<HTMLElement>('[role=tab]')[i].focus({ preventScroll: true })
    /* On phones the screen is tall: go back to its start when switching. */
    if (boxRef.current && boxRef.current.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* Links to a service elsewhere on this page (the footer) only change the
     address, so check it again after one is clicked. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href*="/services#"]')
      if (!link) return
      setTimeout(() => { window.dispatchEvent(new Event(CHANGED)); window.scrollTo({ top: 0, behavior: 'smooth' }) }, 120)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const onKey = (e: KeyboardEvent) => {
    const to = { ArrowRight: (active + 1) % tabs.length, ArrowLeft: (active - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    open(to, true)
  }

  return (
    <div className="svc" ref={boxRef}>
      {tabs.map((t) => <span key={t.slug} id={t.slug} className="svc-mark" />)}
      <div className="svc-bar">
        <div className="wrap">
          <div className="svc-tabs" role="tablist" aria-label="Services" ref={listRef} onKeyDown={onKey}>
            <span className="svc-pill glide" ref={pillRef} aria-hidden="true" />
            {tabs.map((t, i) => (
              <button
                key={t.slug} type="button" role="tab" id={`tab-${t.slug}`}
                aria-selected={i === active} aria-controls={`panel-${t.slug}`} tabIndex={i === active ? 0 : -1}
                onClick={() => open(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="svc-screens">
        {tabs.map((t, i) => (
          <div
            key={t.slug} className="svc-screen" role="tabpanel" id={`panel-${t.slug}`} aria-labelledby={`tab-${t.slug}`}
            data-side={i === active ? 'here' : i < active ? 'left' : 'right'} inert={i !== active}
          >
            {t.screen}
          </div>
        ))}
      </div>
    </div>
  )
}
