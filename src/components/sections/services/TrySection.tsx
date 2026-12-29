/* The frame around each "try it yourself" demo: words on one side, the
   working demo on the other. Styles: try.css */
import type { ReactNode } from 'react'

export default function TrySection({ title, body, note, children }: { title: string; body: string; note: string; children: ReactNode }) {
  return (
    <div className="try band-paper">
      <div className="wrap">
        <div className="try-demo">{children}</div>
        <div className="try-text">
          <h2>{title}</h2>
          <p className="lede soft">{body}</p>
          <p className="try-note">{note}</p>
        </div>
      </div>
    </div>
  )
}
