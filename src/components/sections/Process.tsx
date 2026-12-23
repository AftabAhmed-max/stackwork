/* ============================================
   PROCESS — five steps, stepped like the logo
   ============================================ */
import type { CSSProperties } from 'react'
import { PROCESS } from '@/content/site'

export default function Process() {
  return (
    <section className="band band-paper fit">
      <div className="wrap">
        <div className="intro">
          <h2>From first call to launch</h2>
        </div>
        <ol className="steps">
          {PROCESS.map((step, i) => (
            <li key={step.title} style={{ '--i': i } as CSSProperties}>
              <h3>{step.title}</h3>
              <p className="soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
