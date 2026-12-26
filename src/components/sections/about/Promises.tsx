/* ============================================
   PROMISES — four tiles, each one acting out what
   it says. Scenes are CSS only (site.css, section 9).
   ============================================ */
import type { CSSProperties } from 'react'
import PlayInView from '@/components/ui/PlayInView'

const n = (value: number) => ({ '--n': value }) as CSSProperties

export default function Promises() {
  return (
    <section className="band band-navy fit">
      <div className="wrap">
        <div className="intro wide"><h2>What you can count on</h2></div>

        <PlayInView className="tiles">
          <div className="tile tile-white">
            <div>
              <h3>You talk to the person building it</h3>
              <p>Your questions go straight to me, and so do your changes.</p>
            </div>
            <div className="chat" aria-hidden="true">
              <span className="chat-you">Can the button be bigger?</span>
              <span className="chat-dots"><i style={n(0)} /><i style={n(1)} /><i style={n(2)} /></span>
              <span className="chat-me">Done. Have a look.</span>
              <span className="chat-button">Book now</span>
            </div>
          </div>

          <div className="tile tile-slate">
            <div>
              <h3>You see it before you commit</h3>
              <p>You approve a free wireframe and a fixed price before I write any code.</p>
            </div>
            <div className="wipe" aria-hidden="true">
              {['wipe-plain', 'wipe-done'].map((layer) => (
                <div key={layer} className={layer}><i /><i /><i /><i /><i /><i /></div>
              ))}
              <b />
            </div>
          </div>

          <div className="tile tile-orange">
            <div>
              <h3>You own all of it</h3>
              <p>The source code is yours after payment. You are never locked in.</p>
            </div>
            <div className="own" aria-hidden="true">
              {['Design', 'Source code', 'Admin login'].map((label, i) => (
                <div key={label} style={n(i)}>
                  <span>{label}</span>
                  <b><em>Stackwork</em><em>Yours</em></b>
                </div>
              ))}
            </div>
          </div>

          <div className="tile tile-deep">
            <div>
              <h3>You are not left alone after launch</h3>
              <p>You get a recorded walkthrough and 30 days of support, and I’m still here after that.</p>
            </div>
            <div className="days" aria-hidden="true">
              {Array.from({ length: 30 }, (_, i) => <i key={i} style={n(i)} />)}
            </div>
          </div>
        </PlayInView>
      </div>
    </section>
  )
}
