/* ============================================
   PHONE FIELD
   A country code list you can scroll or type in,
   next to the number itself.
   Pasting a full number like +91 98765 43210 picks
   the country by itself.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { searchDialCodes, splitNumber, type DialCode } from '@/content/dial-codes'

type Props = {
  country:   DialCode
  onCountry: (c: DialCode) => void
  number:    string
  onNumber:  (v: string) => void
  error?:    string
}

/* Opening the list puts the cursor in its search box, without moving the page. */
const focusOnOpen = (el: HTMLInputElement | null) => el?.focus({ preventScroll: true })

export default function PhoneField({ country, onCountry, number, onNumber, error }: Props) {
  const [open,   setOpen]   = useState(false)
  const [query,  setQuery]  = useState('')
  const [active, setActive] = useState(0)
  const boxRef    = useRef<HTMLDivElement>(null)
  const listRef   = useRef<HTMLUListElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const numberRef = useRef<HTMLInputElement>(null)

  const results = open ? searchDialCodes(query) : []

  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => !boxRef.current?.contains(e.target as Node) && setOpen(false)
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  /* Keep the highlighted row in view, without moving the page. */
  useEffect(() => {
    const list = listRef.current, row = list?.children[active] as HTMLElement | undefined
    if (!list || !row) return
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight
  }, [active, open, query])

  const show = () => { setQuery(''); setActive(0); setOpen(true) }
  const pick = (c?: DialCode) => {
    if (!c) return
    onCountry(c)
    setOpen(false)
    numberRef.current?.focus({ preventScroll: true })
  }

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown')    { e.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter')   { e.preventDefault(); pick(results[active]) }
    else if (e.key === 'Escape')  { e.preventDefault(); setOpen(false); buttonRef.current?.focus() }
    else if (e.key === 'Tab')     setOpen(false)
  }

  const typeNumber = (value: string) => {
    const full = splitNumber(value)
    /* Wait until enough digits are there to be sure of the country. */
    if (full && full.rest.length >= 6) { onCountry(full.country); onNumber(full.rest) }
    else onNumber(value)
  }

  return (
    <div className="field phone" ref={boxRef}>
      <label htmlFor="whatsapp">WhatsApp number</label>
      <div className="phone-row">
        <button
          type="button" className="phone-code" ref={buttonRef}
          aria-haspopup="listbox" aria-expanded={open}
          aria-label={`Country code: ${country.name}, +${country.code}. Change`}
          onClick={() => (open ? setOpen(false) : show())}
        >
          <b>{country.iso}</b>
          <span className="phone-roll" key={country.iso}>+{country.code}</span>
          <ChevronDown size={18} aria-hidden />
        </button>
        <input
          id="whatsapp" name="whatsapp" ref={numberRef} data-first
          type="tel" inputMode="tel" autoComplete="tel" maxLength={24} required
          value={number} onChange={(e) => typeNumber(e.target.value)}
          {...(error ? { 'aria-invalid': true, 'aria-describedby': 'whatsapp-error' } : {})}
        />
      </div>

      {open && (
        <div className="phone-menu">
          <input
            ref={focusOnOpen} role="combobox" aria-expanded="true" aria-controls="codes" aria-autocomplete="list"
            aria-label="Search country or code" placeholder="Type a country or code"
            aria-activedescendant={results[active] ? `code-${results[active].iso}` : undefined}
            autoComplete="off" value={query} onKeyDown={onKey}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
          />
          <ul id="codes" role="listbox" aria-label="Country codes" ref={listRef}>
            {results.map((c, i) => (
              <li
                key={c.iso} id={`code-${c.iso}`} role="option" aria-selected={c.iso === country.iso} data-active={i === active}
                onPointerMove={() => setActive(i)} onClick={() => pick(c)}
              >
                <b>{c.iso}</b><span>{c.name}</span><em>+{c.code}</em>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p>No country found. Check the spelling.</p>}
        </div>
      )}
      {error && <p className="field-error" id="whatsapp-error" role="alert">{error}</p>}
    </div>
  )
}
