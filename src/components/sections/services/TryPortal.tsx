/* ============================================
   TRY: PORTAL
   One system seen by three people. Switching person
   unlocks or hides each card, which shows that
   everyone sees only what they should.
   ============================================ */
'use client'

import { useState } from 'react'
import { useGlide } from '@/components/ui/useGlide'
import TrySection from './TrySection'

const PEOPLE = [
  { who: 'You',         line: 'You see everything.' },
  { who: 'Your team',   line: 'Your team sees its own work.' },
  { who: 'A customer',  line: 'A customer sees only their own order.' },
]

/* sees: which of the three people can open the card */
const CARDS = [
  { title: 'Money in and out', sees: [0],       art: 'bars' },
  { title: 'All customers',    sees: [0, 1],    art: 'rows' },
  { title: 'Today’s tasks',    sees: [0, 1],    art: 'ticks' },
  { title: 'Staff and pay',    sees: [0],       art: 'rows' },
  { title: 'Order progress',   sees: [0, 1, 2], art: 'track' },
  { title: 'Invoices',         sees: [0, 2],    art: 'rows' },
] as const

const Art = ({ kind }: { kind: string }) => (
  <div className={`role-art role-${kind}`}>{Array.from({ length: kind === 'bars' ? 6 : 3 }, (_, i) => <i key={i} />)}</div>
)

export default function TryPortal() {
  const [who, setWho] = useState(0)
  const markRef = useGlide('button', who)

  return (
    <TrySection title="Everyone sees only their part" body="Choose who is logged in and see what they can open." note="Nobody sees what they shouldn’t, so you can share it with your whole team without worry.">
      <div className="roles">
        <div className="roles-row" role="group" aria-label="Who is logged in">
          <span className="glide" ref={markRef} aria-hidden="true" />
          {PEOPLE.map((p, i) => <button key={p.who} type="button" aria-pressed={i === who} onClick={() => setWho(i)}>{p.who}</button>)}
        </div>
        <ul>
          {CARDS.map((c) => {
            const open = (c.sees as readonly number[]).includes(who)
            return (
              <li key={c.title} data-open={open}>
                <b>{c.title}</b>
                <Art kind={c.art} />
                <span className="role-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>{!open && <span className="sr-only">Hidden</span>}</span>
              </li>
            )
          })}
        </ul>
        <p key={who} role="status">{PEOPLE[who].line}</p>
      </div>
    </TrySection>
  )
}
