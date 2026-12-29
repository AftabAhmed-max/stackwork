/* ============================================
   PROJECT PREVIEW
   Shows a project inside whatever box it is put in.
   Sites that look good in a picture use their picture.
   Apps behind a login get a small animated version that
   shows what they do, in their own colours.
   Styles: previews.css. They play while their box is open.
   ============================================ */
import type { ReactNode } from 'react'
import Image from 'next/image'
import type { Project } from '@/content/site'

const Tap = ({ at }: { at: string }) => <b className={`pv-tap ${at}`} />

function Shell({ kind, name, title, children }: { kind: string; name: string; title: string; children: ReactNode }) {
  return (
    <div className={`pv pv-${kind}`} aria-hidden="true">
      <div className="pv-in">
        <div className="pv-side"><b>{name}</b><i /><i /><i /><i /></div>
        <div className="pv-main"><b className="pv-title">{title}</b>{children}</div>
      </div>
    </div>
  )
}

const Dealwise = () => (
  <Shell kind="deal" name="Dealwise" title="Deals">
    {['New', 'Talking', 'Won'].map((c, i) => (
      <div key={c} className="deal-col"><b>{c}</b>{Array.from({ length: [2, 1, 1][i] }, (_, n) => <p key={n}><i /><i /></p>)}</div>
    ))}
    <div className="deal-card"><b>Blue Door Café</b><span>New website</span><em>Won</em></div>
    <div className="deal-pop">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
  </Shell>
)

const StoreOps = () => (
  <Shell kind="ops" name="StoreOps" title="Stock">
    <ul>{['Rice', 'Olive oil', 'Green tea'].map((n) => <li key={n}><b>{n}</b><span><i /></span></li>)}</ul>
    <div className="ops-chart">
      <b>Sales this month</b>
      <svg viewBox="0 0 300 80" preserveAspectRatio="none"><path d="M0 66C30 60 44 40 74 46S120 60 150 40s50-8 78-22 46-8 72-14V80H0z" /><path d="M0 66C30 60 44 40 74 46S120 60 150 40s50-8 78-22 46-8 72-14" /></svg>
    </div>
    <div className="ops-alert"><b>Olive oil is running low</b><span>Order more</span><Tap at="ops-tap" /></div>
  </Shell>
)

const PeopleDesk = () => (
  <Shell kind="people" name="PeopleDesk" title="Leave requests">
    <ul>
      {[['PS', 'Priya', '3 days'], ['TS', 'Tushar', '1 day'], ['KN', 'Kavita', '2 days']].map(([a, n, d]) => (
        <li key={n}><i>{a}</i><b>{n}</b><small>{d}</small><span><em>Approve</em><em>Approved ✓</em>{n === 'Priya' && <Tap at="people-tap" />}</span></li>
      ))}
    </ul>
    <div className="people-cal"><b>Team calendar</b><div>{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</div></div>
  </Shell>
)

const InsightIQ = () => (
  <div className="pv pv-iq" aria-hidden="true">
    <div className="pv-in">
      <b className="iq-name">InsightIQ</b>
      <div className="iq-ask"><span>Which city sold the most?</span><em>Ask</em></div>
      <div className="iq-bars">{[['Pune', 46], ['Delhi', 68], ['Mumbai', 100], ['Chennai', 57], ['Surat', 34]].map(([c, h]) => <p key={c}><i style={{ height: `${h}%` }} /><span>{c}</span></p>)}</div>
      <p className="iq-answer">Mumbai sold the most</p>
    </div>
  </div>
)

const DailyBasket = () => (
  <div className="pv pv-basket" aria-hidden="true">
    <div className="pv-in">
      <div className="bas-top"><b>DailyBasket</b><span><svg viewBox="0 0 24 24"><path d="M3 5h3l2.4 10h9.8L21 8H7.2M10 20h.01M17 20h.01" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg><i><u>1</u><u>2</u><u>3</u></i></span></div>
      <div className="bas-shop">{['Spinach', 'Bananas', 'Tomatoes', 'Onions'].map((n) => <p key={n}><i /><b>{n}</b><span>Add</span></p>)}</div>
      <div className="bas-list"><b>Your basket</b>{['Spinach', 'Bananas', 'Tomatoes'].map((n) => <p key={n}><i />{n}</p>)}</div>
      <div className="bas-track"><i /><span>Packed</span><span>On the way</span><span>At your door</span></div>
    </div>
  </div>
)

const ANIMATED: Record<string, { Scene: () => ReactNode; colour: string; icon: string }> = {
  'DailyBasket': { Scene: DailyBasket, colour: '#079669', icon: 'M3 5h3l2.4 10h9.8L21 8H7.2M10 20h.01M17 20h.01' },
  'StoreOps':    { Scene: StoreOps,    colour: '#0EA5E9', icon: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8' },
  'Dealwise':    { Scene: Dealwise,    colour: '#2563EB', icon: 'M4 17l6-6 4 4 6-8M15 7h5v5' },
  'PeopleDesk':  { Scene: PeopleDesk,  colour: '#6366F1', icon: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 19c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 0 0 0-6M18 14c2 1 3 3 3 5' },
  'InsightIQ':   { Scene: InsightIQ,   colour: '#7C3AED', icon: 'M5 20v-7M12 20V5M19 20v-10' },
}

type Props = { project: Project; sizes: string; alt?: string; preload?: boolean; eager?: boolean }

export default function ProjectPreview({ project, sizes, alt = '', preload, eager }: Props) {
  const animated = ANIMATED[project.name]
  if (animated) return <>{alt && <span className="sr-only">{alt}</span>}<animated.Scene /></>
  if (!project.image) return null
  return (
    <Image
      src={project.image} alt={alt} fill sizes={sizes} preload={preload} loading={eager ? 'eager' : undefined}
      style={{ objectPosition: project.position ?? 'top' }}
    />
  )
}

/** Small square version for lists. */
export function ProjectMark({ project }: { project: Project }) {
  const animated = ANIMATED[project.name]
  if (animated) return (
    <svg viewBox="0 0 24 24" style={{ background: animated.colour }} aria-hidden="true">
      <path d={animated.icon} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
  return project.image ? <Image src={project.image} alt="" fill sizes="72px" style={{ objectPosition: project.position ?? 'top' }} /> : null
}
