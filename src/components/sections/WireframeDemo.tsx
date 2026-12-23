/* ============================================
   WIREFRAME DEMO
   The real sample wireframe inside a browser window
   or a phone. The page is drawn at its true size
   (1280 or 390 wide) and scaled down to fit, so it
   always shows a complete screen, never a slice.
   ============================================ */
'use client'

import { useEffect, useRef, useState } from 'react'

const SRC = '/samples/lumiere-salon-wireframe.html'

/* True page size, plus the frame drawn around it. */
const DEVICES = {
  desktop: { width: 1280, height: 780, frameX: 0,  frameY: 38 },
  phone:   { width: 390,  height: 800, frameX: 20, frameY: 20 },
}

export default function WireframeDemo() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [stage, setStage]   = useState<{ width: number; height: number } | null>(null)
  const [choice, setChoice] = useState<'desktop' | 'phone'>('desktop')
  const [live, setLive]     = useState(false)

  useEffect(() => {
    if (!stageRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setStage({ width, height })
    })
    observer.observe(stageRef.current)
    return () => observer.disconnect()
  }, [])

  /* A shrunken desktop page is unreadable on a phone, so show the phone view. */
  const view   = stage && stage.width < 560 ? 'phone' : choice
  const device = DEVICES[view]
  const scale  = stage
    ? Math.min((stage.width - device.frameX) / device.width, (stage.height - device.frameY) / device.height)
    : 0

  return (
    <section className="band band-navy fit" id="wireframe">
      <div className="wrap demo">
        <div className="demo-text">
          <h2>See it before we build it</h2>
          <p className="lede soft">
            Every project starts with a free wireframe like this one, made for a sample salon.
            You click through it and approve it before we write any code.
          </p>
          <div className="switch" role="group" aria-label="Preview size">
            <button type="button" aria-pressed={view === 'desktop'} onClick={() => setChoice('desktop')}>Desktop</button>
            <button type="button" aria-pressed={view === 'phone'} onClick={() => setChoice('phone')}>Phone</button>
          </div>
          <p>
            <a className="text-link" href={SRC} target="_blank" rel="noreferrer">Open it in its own tab</a>
          </p>
        </div>

        <div className="demo-stage" ref={stageRef}>
          <div className="device" data-view={view} style={{ visibility: stage ? 'visible' : 'hidden' }}>
            <div className="device-bar" aria-hidden="true"><i /><i /><i /><span>Sample wireframe</span></div>
            <div className="device-screen" style={{ width: device.width * scale, height: device.height * scale }}>
              <iframe
                src={SRC}
                title="Sample wireframe for Lumière Salon"
                loading="lazy"
                tabIndex={live ? 0 : -1}
                style={{ width: device.width, height: device.height, transform: `scale(${scale})` }}
              />
              {!live && (
                <button type="button" className="demo-cover" onClick={() => setLive(true)}>
                  <span className="btn btn-primary">Try it</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
