/* ============================================
   TRY: ONLINE STORE
   The visitor plays the owner. They add a product or
   mark one as sold out, and the shop next to it
   changes straight away.
   ============================================ */
'use client'

import { useState } from 'react'
import TrySection from './TrySection'

const ART: Record<string, { name: string; bg: string; paths: [string, string][] }> = {
  mug:    { name: 'Clay mug',  bg: '#FFE8DF', paths: [['M20 18h34v28a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z', '#FF6B35'], ['M54 24h6a9 9 0 0 1 0 19h-6v-5h5a4 4 0 0 0 0-9h-5z', '#FF6B35'], ['M20 28h34v7H20z', '#0D1B3E']] },
  lamp:   { name: 'Desk lamp', bg: '#DCE5F2', paths: [['M30 12h20l9 22H21z', '#3A5F8A'], ['M38 34h4v21h-4zM27 55h26v5H27z', '#0D1B3E']] },
  bag:    { name: 'Tote bag',  bg: '#F6DDD3', paths: [['M22 27h36l4 32H18z', '#B9502F'], ['M29 32v-8a11 11 0 0 1 22 0v8h-4v-8a7 7 0 0 0-14 0v8z', '#0D1B3E']] },
  candle: { name: 'Candle',    bg: '#FFF1CC', paths: [['M28 32h24v28H28z', '#86433A'], ['M40 10c6 8 7 11 7 14a7 7 0 0 1-14 0c0-3 1-6 7-14z', '#FF6B35'], ['M28 42h24v8H28z', '#FFE8DF']] },
}
const Art = ({ kind }: { kind: string }) => <svg viewBox="0 0 80 70" style={{ background: ART[kind].bg }}>{ART[kind].paths.map(([d, f]) => <path key={d} d={d} fill={f} />)}</svg>

type Product = { id: number; kind: string; name: string; sold: boolean }
const FULL = 6

export default function TryStore() {
  const [items, setItems] = useState<Product[]>([
    { id: 1, kind: 'mug',  name: 'Clay mug',  sold: false },
    { id: 2, kind: 'lamp', name: 'Desk lamp', sold: false },
    { id: 3, kind: 'bag',  name: 'Tote bag',  sold: false },
  ])
  const [kind, setKind] = useState('candle')
  const [name, setName] = useState('')

  const add = () => {
    setItems((l) => [{ id: Math.max(...l.map((p) => p.id)) + 1, kind, name: name.trim() || ART[kind].name, sold: false }, ...l].slice(0, FULL))
    setName('')
  }
  const toggle = (id: number) => setItems((l) => l.map((p) => (p.id === id ? { ...p, sold: !p.sold } : p)))

  return (
    <TrySection title="Run a shop for a minute" body="Add a product, or tap one to mark it as sold out. Your shop changes the same second." note="Looking after your real shop is this simple too. No waiting for us to change it for you.">
      <div className="shop">
        <form className="shop-you" onSubmit={(e) => { e.preventDefault(); add() }}>
          <b>You</b>
          <div className="shop-pics" role="group" aria-label="Product picture">
            {Object.keys(ART).map((k) => <button key={k} type="button" aria-label={ART[k].name} aria-pressed={k === kind} onClick={() => setKind(k)}><Art kind={k} /></button>)}
          </div>
          <input aria-label="Product name" placeholder={ART[kind].name} maxLength={18} value={name} onChange={(e) => setName(e.target.value)} />
          <button type="submit" className="btn btn-primary">Put it in my shop</button>
        </form>
        <div className="shop-page">
          <b>Your shop</b>
          <ul aria-live="polite">
            {items.map((p) => (
              <li key={p.id}>
                <button type="button" data-sold={p.sold} aria-pressed={p.sold} onClick={() => toggle(p.id)}>
                  <Art kind={p.kind} /><span>{p.name}</span><em>{p.sold ? 'Sold out' : 'In stock'}</em>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TrySection>
  )
}
