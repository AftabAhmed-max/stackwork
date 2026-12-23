/* ============================================
   FAQ — questions and answers from site.ts
   ============================================ */
import { FAQ } from '@/content/site'

export default function Faq() {
  return (
    <section className="band band-paper">
      <div className="wrap faq">
        <h2>Questions people ask first</h2>
        <div>
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p className="soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
