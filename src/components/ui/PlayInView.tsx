/* Runs the CSS animations inside it only while it is on screen.
   Pair with [data-play='true'] rules in site.css. */
'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function PlayInView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setPlay(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={ref} className={className} data-play={play}>{children}</div>
}
