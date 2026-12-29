/* ============================================
   PORTAL SCENE
   Scattered sheets and notes tidy themselves into one
   dashboard. Every card is one element with a messy
   side and a clean side. CSS only, decorative.
   ============================================ */
import type { ReactNode } from 'react'

const CARDS: { key: string; mess: string; clean: ReactNode }[] = [
  { key: 'a', mess: 'orders final 2',   clean: <><b>Orders</b><i /></> },
  { key: 'b', mess: 'staff list NEW',   clean: <><b>Team</b><i /></> },
  { key: 'c', mess: 'who paid??',       clean: <><b>Payments</b><i /></> },
  { key: 'd', mess: 'copy of sales (3)', clean: <><b>This week</b><p>{[45, 62, 50, 74, 66, 92].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</p></> },
  { key: 'e', mess: 'call back Omar!',  clean: <><b>To do</b><ul><li>Call Omar</li><li>Send quote</li><li>Restock</li></ul></> },
]

export default function PortalScene() {
  return (
    <div className="sc pt" aria-hidden="true">
      <div className="pt-dash"><div><i /><i /><i /><i /></div></div>
      {CARDS.map((c) => (
        <div key={c.key} className={`pt-card pt-${c.key}`}>
          <div className="pt-mess"><b>{c.mess}</b></div>
          <div className="pt-clean">{c.clean}</div>
        </div>
      ))}
      <p className="sc-say"><span>Today: sheets and notes everywhere</span><span>Everything moves into one place</span><span>See your whole business at a glance</span></p>
    </div>
  )
}
