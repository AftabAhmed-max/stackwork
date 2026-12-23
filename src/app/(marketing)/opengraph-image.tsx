/* ============================================
   SHARE IMAGE — shown when a link is pasted into
   WhatsApp, LinkedIn, Instagram DMs and so on.
   Generated once at build time.
   ============================================ */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { SERVICES } from '@/content/site'

export const alt = 'Stackwork: websites, online stores, booking systems and business portals'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const bars = [
  { bg: '#FF6B35', fg: '#0D1B3E' },
  { bg: '#B9502F', fg: '#FFFFFF' },
  { bg: '#86433A', fg: '#FFFFFF' },
  { bg: '#FFFFFF', fg: '#0D1B3E' },
]

export default async function OpenGraphImage() {
  const syne = await readFile(join(process.cwd(), 'src/assets/syne-700.woff'))

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: '#0D1B3E', color: '#FFFFFF', fontFamily: 'Syne' }}>
        <div style={{ display: 'flex', fontSize: 40 }}>
          Stack<span style={{ color: '#FF6B35' }}>work</span>
        </div>
        <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.05, letterSpacing: '-0.03em', maxWidth: 900 }}>
          Get the website. Skip the tech team.
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SERVICES.map((s, i) => (
            <div key={s.slug} style={{ display: 'flex', alignItems: 'center', height: 50, marginLeft: i * 44, marginRight: i * 22, padding: '0 24px', borderRadius: 8, fontSize: 24, background: bars[i].bg, color: bars[i].fg }}>
              {s.short}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Syne', data: syne, weight: 700, style: 'normal' }],
    },
  )
}
