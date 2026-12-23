/* ============================================
   WAYS TO WORK — the three ways to work with us
   ============================================ */
import { WAYS_TO_WORK } from '@/content/site'

export default function WaysToWork() {
  return (
    <section className="band band-white fit">
      <div className="wrap">
        <div className="intro">
          <h2>How we work together</h2>
        </div>
        <div className="columns">
          {WAYS_TO_WORK.map((m) => (
            <div key={m.title}>
              <h3>{m.title}</h3>
              <p className="soft">{m.body}</p>
              <ul className="ticks">
                {m.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
