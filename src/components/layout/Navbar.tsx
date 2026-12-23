/* ============================================
   NAVBAR
   One list of links: a row on desktop, a full
   panel on mobile (site.css handles the switch).
   ============================================ */
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/ui/Logo'

const links = [
  { label: 'Home',     href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About',    href: '/about' },
  { label: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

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
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>

        <nav id="site-nav" className="nav-links" data-open={open} aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              onClick={close}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-primary" onClick={close}>
            Get a free quote
          </Link>
        </nav>
      </div>
    </header>
  )
}
