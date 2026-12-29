/* ============================================
   TRY: WEBSITE
   Type a business name, pick a kind of business, and a
   small website dresses itself up to match, on a wide
   screen and on a phone.
   ============================================ */
'use client'

import { useState, type CSSProperties } from 'react'
import TrySection from './TrySection'

type Look = { kind: string; sample: string; line: string; action: string; menu: string[]; bg: string; ink: string; main: string; on: string; soft: string; art: string[] }

/* art: SVG paths. The first is filled with the main colour, the rest with the ink. */
const LOOKS: Look[] = [
  { kind: 'Restaurant', sample: 'Olive & Thyme', line: 'Dinner worth staying late for', action: 'Book a table', menu: ['Menu', 'Our story', 'Find us'], bg: '#FBF3E7', ink: '#3B2314', main: '#C2410C', on: '#FFFFFF', soft: '#F3DEC2',
    art: ['M20 62a40 40 0 0 1 80 0z', 'M12 66h96v7H12z', 'M56 14h8v9h-8z'] },
  { kind: 'Clinic', sample: 'Bright Smile', line: 'Gentle care, close to home', action: 'Book a visit', menu: ['Doctors', 'Treatments', 'Contact'], bg: '#F0F9FB', ink: '#0F3A4A', main: '#0E7490', on: '#FFFFFF', soft: '#CDEBF1',
    art: ['M60 80C18 54 24 18 46 20c8 1 12 6 14 10 2-4 6-9 14-10 22-2 28 34-14 60z', 'M56 36h8v24h-8z', 'M48 44h24v8H48z'] },
  { kind: 'Salon', sample: 'Velvet Room', line: 'Leave feeling like yourself again', action: 'Book now', menu: ['Services', 'Team', 'Gallery'], bg: '#FCF1F4', ink: '#43162B', main: '#9D174D', on: '#FFFFFF', soft: '#F6D5DF',
    art: ['M34 14h30a18 18 0 0 1 0 36H34z', 'M42 50h13l-5 32H40z', 'M18 20h12v24H18z'] },
  { kind: 'Gym', sample: 'Iron House', line: 'Stronger than last week', action: 'Try a class', menu: ['Classes', 'Coaches', 'Join'], bg: '#17181C', ink: '#F5F5F4', main: '#BEF264', on: '#17181C', soft: '#2B2D34',
    art: ['M24 26h14v40H24zM82 26h14v40H82z', 'M38 42h44v8H38z', 'M12 34h9v24h-9zM99 34h9v24h-9z'] },
  { kind: 'Law office', sample: 'Haddad & Partners', line: 'Clear advice when it matters most', action: 'Talk to us', menu: ['Practice', 'People', 'Contact'], bg: '#F4F1EA', ink: '#1F2A37', main: '#1E3A5F', on: '#FFFFFF', soft: '#DDD5C3',
    art: ['M60 10l46 22H14z', 'M24 38h10v32H24zM55 38h10v32H55zM86 38h10v32H86z', 'M14 74h92v8H14z'] },
]

function Site({ look, name, phone }: { look: Look; name: string; phone?: boolean }) {
  return (
    <div className={phone ? 'mini mini-phone' : 'mini'} key={look.kind}>
      <div className="mini-top"><b>{name}</b>{phone ? <i /> : <span>{look.menu.map((m) => <em key={m}>{m}</em>)}</span>}</div>
      <div className="mini-hero">
        <div><strong>{look.line}</strong><span className="mini-btn">{look.action}</span></div>
        <svg viewBox="0 0 120 92">{look.art.map((d, i) => <path key={d} d={d} fill={i ? 'var(--ink)' : 'var(--main)'} />)}</svg>
      </div>
      <div className="mini-cards"><i /><i /><i /></div>
    </div>
  )
}

export default function TryWebsite() {
  const [pick, setPick] = useState(0)
  const [name, setName] = useState('')
  const look  = LOOKS[pick]
  const shown = name.trim() || look.sample
  const style = { '--bg': look.bg, '--ink': look.ink, '--main': look.main, '--on': look.on, '--soft': look.soft } as CSSProperties

  return (
    <TrySection title="See your own business online" body="Type your business name, then pick what you do." note="This is only a quick sketch. We design yours from scratch, around your business.">
      <div className="try-bar">
        <input aria-label="Your business name" placeholder="Your business name" maxLength={22} value={name} onChange={(e) => setName(e.target.value)} />
        <div className="chips" role="group" aria-label="Kind of business">
          {LOOKS.map((l, i) => <button key={l.kind} type="button" aria-pressed={i === pick} onClick={() => setPick(i)}>{l.kind}</button>)}
        </div>
      </div>
      <div className="minis" style={style} aria-hidden="true">
        <Site look={look} name={shown} />
        <Site look={look} name={shown} phone />
      </div>
    </TrySection>
  )
}
