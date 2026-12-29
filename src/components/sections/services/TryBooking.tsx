/* ============================================
   TRY: BOOKING
   Two customers, one calendar. The visitor books on
   either phone and sees that the same time can never
   be taken twice.
   ============================================ */
'use client'

import { useState } from 'react'
import TrySection from './TrySection'

const TIMES  = ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30']
const PEOPLE = ['Sara', 'Omar'] as const
type Person  = (typeof PEOPLE)[number]

export default function TryBooking() {
  const [day,    setDay]    = useState<Record<string, Person>>({ '4:30': 'Omar' })
  const [refuse, setRefuse] = useState<{ who: Person; time: string; n: number } | null>(null)

  const tap = (who: Person, time: string) => {
    const owner = day[time]
    if (owner && owner !== who) { setRefuse((r) => ({ who, time, n: (r?.n ?? 0) + 1 })); return }
    setRefuse(null)
    setDay((d) => {
      const next = { ...d }
      if (owner) delete next[time]
      else next[time] = who
      return next
    })
  }

  const count = Object.keys(day).length

  return (
    <TrySection title="Try to book it twice" body="Pick a time on Sara’s phone. Then try to take the same one on Omar’s." note="Your customers book day and night, and you never have to say “sorry, that one’s gone”.">
      <div className="duo">
        {PEOPLE.map((who) => (
          <div key={who} className="duo-phone" data-who={who}>
            <b>{who}’s phone</b>
            <div role="group" aria-label={`${who} picks a time`}>
              {TIMES.map((t) => {
                const state = !day[t] ? 'free' : day[t] === who ? 'mine' : 'taken'
                const no = refuse?.who === who && refuse.time === t
                return (
                  <button key={no ? `${t}-${refuse.n}` : t} type="button" data-state={state} data-no={no} aria-pressed={state === 'mine'} aria-label={`${t}, ${state === 'taken' ? 'taken' : state === 'mine' ? 'booked' : 'free'}`} onClick={() => tap(who, t)}>
                    {t}{state === 'taken' && <small>Taken</small>}
                  </button>
                )
              })}
            </div>
            <p role="status">{refuse?.who === who ? `${refuse.time} was just taken. Pick another.` : Object.values(day).includes(who) ? 'Booked. See you then!' : 'Pick a time'}</p>
          </div>
        ))}
        <div className="duo-day">
          <b>Your day</b>
          <ul>
            {TIMES.map((t) => <li key={t}><span>{t}</span>{day[t] ? <em key={day[t]} data-who={day[t]}>{day[t]}</em> : <i />}</li>)}
          </ul>
          <button type="button" disabled={!count} onClick={() => { setDay({}); setRefuse(null) }}>Clear the day</button>
        </div>
      </div>
    </TrySection>
  )
}
