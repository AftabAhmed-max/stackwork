/* ============================================
   WORK SHOWCASE
   Past work on the left, a live scene for it on the
   right. The orange bar fills, then the next one
   opens. Pointing at a title opens it and holds it
   there; moving away starts the switching again.
   ============================================ */
'use client'

import { useState, type CSSProperties, type ReactNode } from 'react'
import PlayInView from '@/components/ui/PlayInView'

const vars = (v: Record<string, string | number>) => v as CSSProperties

/* 30 branches in two rings around the hub. Rounded so the server and
   the browser always produce exactly the same numbers. */
const branches = Array.from({ length: 30 }, (_, i) => {
  const inner = i < 12
  const angle = (inner ? i / 12 : (i - 12) / 18) * Math.PI * 2 + (inner ? 0.26 : 0)
  return {
    x: Math.round(Math.cos(angle) * (inner ? 150 : 268)),
    y: Math.round(Math.sin(angle) * (inner ? 92 : 164)),
  }
})

function BranchScene() {
  return (
    <svg viewBox="-320 -200 640 400">
      {branches.map((b, i) => <line key={i} x2={b.x} y2={b.y} className="net-line" />)}
      {branches.map((b, i) => (
        <g key={i} style={vars({ '--x': `${b.x}px`, '--y': `${b.y}px`, '--n': (i * 7) % 30 })}>
          <rect x={b.x - 10} y={b.y - 10} width="20" height="20" rx="5" className="net-node" />
          <circle r="4.5" className="net-pulse" />
        </g>
      ))}
      <circle r="46" className="net-ring" />
      <circle r="46" fill="#0D1B3E" stroke="#FF6B35" strokeWidth="2" />
      <rect x="-22" y="-20" width="44" height="11" rx="4" fill="#FF6B35" />
      <rect x="-15" y="-4"  width="32" height="11" rx="4" fill="#FF6B35" fillOpacity="0.75" />
      <rect x="-8"  y="12"  width="21" height="11" rx="4" fill="#FFFFFF" fillOpacity="0.6" />
    </svg>
  )
}

function SearchScene() {
  return (
    <div className="search">
      <div className="search-box"><span>recycling company dubai</span></div>
      <div className="search-list">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="search-row" style={vars({ '--row': i < 1 ? i : i + 1, '--from': i, '--n': 3 - i })}><i /><i /></div>
        ))}
        <div className="search-row search-ours"><b>Your business</b><i /></div>
      </div>
    </div>
  )
}

/* One wave, drawn twice side by side, so sliding it by half loops cleanly. */
const WAVE = 'c40,-70 70,-78 110,-34 s70,58 110,8 s60,-96 110,-52 s70,92 110,54 s50,-62 100,-16 s60,110 100,40'

function MonitorScene() {
  return (
    <div className="monitor">
      <div className="monitor-head"><b>Production</b><span><i />Live</span></div>
      <svg viewBox="0 0 640 220" preserveAspectRatio="none" className="monitor-chart">
        {[44, 88, 132, 176].map((y) => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#1B2B55" />)}
        <g className="monitor-wave">
          <path d={`M0,130 ${WAVE} ${WAVE} V220 H0 Z`} fill="#FF6B35" fillOpacity="0.16" />
          <path d={`M0,130 ${WAVE} ${WAVE}`} fill="none" stroke="#FF6B35" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </g>
      </svg>
      <div className="monitor-bars">
        {[62, 84, 48, 92, 70, 56, 80, 66, 88, 52, 74, 60].map((h, i) => (
          <i key={i} style={vars({ '--h': `${h}%`, '--n': i })} />
        ))}
      </div>
    </div>
  )
}

const work: { title: string; body: string; scene: ReactNode }[] = [
  {
    title: 'Software that keeps branches running',
    body:  'I work on the apps and point-of-sale system that a company in Kuwait uses across 30+ branches every day.',
    scene: <BranchScene />,
  },
  {
    title: 'A website that ranks on Google',
    body:  'I built the website and handled the SEO for a recycling company in Dubai. Its target keywords reached the first pages of Google.',
    scene: <SearchScene />,
  },
  {
    title: 'Live screens that track oil-field production',
    body:  'I built monitoring screens and automated reports that showed engineering teams in Kuwait what was happening in the field.',
    scene: <MonitorScene />,
  },
]

export default function WorkShowcase() {
  const [active, setActive] = useState(0)

  return (
    <section className="band band-white fit">
      <div className="wrap">
        <div className="intro wide">
          <h2>Work that businesses rely on</h2>
          <p className="lede soft">I’ve worked in software and data since 2022.</p>
        </div>

        <PlayInView className="show">
          <ul className="show-list">
            {work.map((w, i) => (
              <li key={w.title} data-on={i === active} onMouseEnter={() => setActive(i)}>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`work-${i}`}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  {w.title}
                </button>
                <div className="show-body" id={`work-${i}`}>
                  <p className="soft"><span>{w.body}</span></p>
                </div>
                <span className="show-bar" aria-hidden="true">
                  <i onAnimationEnd={() => setActive((i + 1) % work.length)} />
                </span>
              </li>
            ))}
          </ul>

          <div className="show-stage" aria-hidden="true">
            {work.map((w, i) => (
              <div key={w.title} className="show-scene" data-on={i === active}>{w.scene}</div>
            ))}
          </div>
        </PlayInView>
      </div>
    </section>
  )
}
