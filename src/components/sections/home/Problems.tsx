/* ============================================
   PROBLEMS — what goes wrong, and our answer
   Each one has a small looping scene drawn in CSS
   (site.css, section 6). They only run while the
   section is on screen.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const n = (value: number) => ({ '--n': value }) as CSSProperties

const pairs: { problem: string; answer: string; scene: ReactNode }[] = [
  {
    problem: 'No developer, no designer, no time to chase freelancers',
    answer:  'One person takes it from first call to launch, so you are not coordinating between vendors.',
    scene: (
      <div className="scene gather" aria-hidden="true">
        {['Design', 'Development', 'Hosting', 'Support'].map((label, i) => (
          <span key={label} style={n(i)}>{label}</span>
        ))}
      </div>
    ),
  },
  {
    problem: 'You paid for a website and got something unusable',
    answer:  'You approve a clickable wireframe before we build, and the source code is yours after payment.',
    scene: (
      <div className="scene page-scene" aria-hidden="true">
        <div><i /><i /><i /><i /><i /><i /><i /></div>
        <b>Approved by you</b>
      </div>
    ),
  },
  {
    problem: 'Bookings and orders still come in through calls and DMs',
    answer:  'Customers book or buy on your own site, and you manage it all from one dashboard.',
    scene: (
      <div className="scene" aria-hidden="true">
        <div className="slots">
          <span>4:00</span>
          <span className="taken" style={n(0)}>4:30</span>
          <span>5:00</span>
          <span className="taken" style={n(1)}>5:30</span>
          <span>6:00</span>
          <span className="taken" style={n(2)}>6:30</span>
        </div>
        <em className="bubble" style={n(0)}>Is 4:30 free?</em>
        <em className="bubble" style={n(1)}>Can I come at 5:30?</em>
        <em className="bubble" style={n(2)}>Hello? Anyone there?</em>
      </div>
    ),
  },
]

export default function Problems() {
  const ref = useRef<HTMLDivElement>(null)
  const [play, setPlay] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(([entry]) => setPlay(entry.isIntersecting), { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="band band-white fit">
      <div className="wrap">
        <div className="intro">
          <h2>If any of this sounds familiar</h2>
        </div>
        <div ref={ref} className="scenes" data-play={play}>
          {pairs.map((p) => (
            <div key={p.problem}>
              {p.scene}
              <h3>{p.problem}</h3>
              <p className="soft">{p.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
