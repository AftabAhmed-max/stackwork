/* ============================================
   WEBSITE SCENE
   A page puts itself together, shrinks into a phone,
   and a customer places an order. All CSS (site.css,
   section 8). Decorative: hidden from screen readers.
   ============================================ */

import type { ReactNode } from 'react'

/* Each piece has a place on the wide page and one on the phone. The outer
   box moves between them, the inner one drops in. */
const PIECES = ['logo', 'menu', 'title', 'line', 'button', 'photo', 'card-a', 'card-b', 'card-c'] as const

const INSIDE: Partial<Record<(typeof PIECES)[number], ReactNode>> = {
  logo:   'Your Business',
  title:  'Fresh flowers, delivered today',
  button: 'Order now',
  menu:   <><i /><i /><i /></>,
  photo: (
    <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">
      <rect width="200" height="150" fill="#FFE1D5" />
      <circle cx="158" cy="34" r="20" fill="#FFC5AE" />
      <g stroke="#3A5F8A" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M100 138C98 108 74 96 66 74" /><path d="M100 138C101 104 102 84 101 56" /><path d="M100 138C103 110 126 98 136 78" />
      </g>
      {[[66, 66, '#FF6B35'], [101, 46, '#B9502F'], [136, 70, '#FF6B35']].map(([x, y, c]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill={String(c)}>
          {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} rx="8" ry="13" cy="-12" transform={`rotate(${r})`} />)}
          <circle r="7.5" fill="#0D1B3E" />
        </g>
      ))}
      <path d="M74 112h52l-8 38H82z" fill="#0D1B3E" />
    </svg>
  ),
}

export default function WebsiteScene() {
  return (
    <div className="sc ws" aria-hidden="true">
      <div className="sc-frame">
        <div className="sc-bar"><i /><i /><i /><span>yourbusiness.com</span></div>
        <div className="sc-page">
          {PIECES.map((p) => (
            <div key={p} className={`ws-piece ws-${p}`}><div>{INSIDE[p]}</div></div>
          ))}
          <b className="sc-tap ws-tap" />
        </div>
      </div>
      <p className="sc-toast"><b>New order</b>Sara, just now</p>
      <p className="sc-say"><span>Your page comes together</span><span>It fits every phone</span><span>A customer places an order</span></p>
    </div>
  )
}
