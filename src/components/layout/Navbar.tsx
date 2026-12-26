/* ============================================
   NAVBAR
   One list of links: a plain row on desktop. On
   mobile the logo's three bars are the menu button,
   and the links open as one big version of that logo,
   with the founder character below.
   ============================================ */
'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '@/components/ui/Logo'
import FounderCharacter from '@/components/sections/about/FounderCharacter'

const links = [
  { label: 'Home',     href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About',    href: '/about' },
  { label: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  /* The character stays a moment longer, so he leaves with the panel. */
  const [guest, setGuest] = useState(false)
  const close  = () => setOpen(false)
  const toggle = () => { if (!open) setGuest(true); setOpen(!open) }

  useEffect(() => {
    if (open || !guest) return
    const timer = setTimeout(() => setGuest(false), 500)
    return () => clearTimeout(timer)
  }, [open, guest])

  /* While the mobile panel is open: Escape closes it, page can't scroll. */
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const wide  = window.matchMedia('(min-width: 821px)')
    const onWide = () => wide.matches && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link href="/" className="logo" aria-label="Stackwork home" onClick={close}>
          <Logo />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={toggle}
        >
          <i /><i /><i />
        </button>

        <nav id="site-nav" className="nav-links" data-open={open} aria-label="Main">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              onClick={close}
              style={{ '--i': i } as CSSProperties}
            >
              {link.label}
              {pathname === link.href && <small aria-hidden="true">You’re here</small>}
            </Link>
          ))}
          <div className="nav-end">
            {guest && (
              <div className="nav-guest" aria-hidden="true">
                <FounderCharacter />
              </div>
            )}
            <div>
              <p className="nav-say" aria-hidden="true">Got a project in mind?</p>
              <Link href="/contact" className="btn btn-primary" onClick={close}>
                Get a free quote
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
