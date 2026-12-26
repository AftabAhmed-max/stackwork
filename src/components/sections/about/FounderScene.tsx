/* ============================================
   FOUNDER SCENE
   The animated character in front of the logo's three
   bars, with small live cards around it. Layers follow
   the mouse by different amounts, which gives the depth.
   ============================================ */
'use client'

import { useEffect, useRef } from 'react'
import FounderCharacter from '@/components/sections/about/FounderCharacter'

export default function FounderScene() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scene = ref.current
    const area  = scene?.closest('section')
    if (!scene || !area) return
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return

    /* -1 to 1 across the section, handed to the CSS. */
    const move = (e: PointerEvent) => {
      const box = area.getBoundingClientRect()
      scene.style.setProperty('--mx', (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3))
      scene.style.setProperty('--my', (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3))
    }
    const leave = () => {
      scene.style.setProperty('--mx', '0')
      scene.style.setProperty('--my', '0')
    }
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerleave', leave)
    return () => {
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div className="scene-me" ref={ref}>
      <div className="me-bars" aria-hidden="true"><i /><i /><i /></div>

      <div className="me-figure">
        <FounderCharacter />
      </div>

      <div className="me-cards" aria-hidden="true">
        <span><b>New booking</b>Today, 5:30 pm</span>
        <span><b><em />Website live</b>Just now</span>
        <span><b>Client message</b>Replied</span>
      </div>
    </div>
  )
}
