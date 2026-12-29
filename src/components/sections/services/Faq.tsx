/* ============================================
   QUESTIONS — a chat with the founder character
   Tap a question and he types the answer. The first
   one plays by itself when the chat comes into view.
   Questions and answers: FAQ in src/content/site.ts
   ============================================ */
'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { FAQ, whatsappLink } from '@/content/site'

type Line = { id: number; from: 'you' | 'me'; text: string }

export default function Faq() {
  const [lines,  setLines]  = useState<Line[]>([{ id: 0, from: 'me', text: 'Hi, I’m Aftab. Pick a question and I’ll answer it here.' }])
  const [asked,  setAsked]  = useState<number[]>([])
  const [typing, setTyping] = useState(false)

  const chatRef = useRef<HTMLDivElement>(null)
  const timers  = useRef<ReturnType<typeof setTimeout>[]>([])
  const nextId  = useRef(1)
  const busy    = useRef(false)

  const ask = useCallback((i: number) => {
    if (busy.current) return
    busy.current = true
    setAsked((a) => (a.includes(i) ? a : [...a, i]))
    setLines((l) => [...l, { id: nextId.current++, from: 'you', text: FAQ[i].q }])
    timers.current.push(
      setTimeout(() => setTyping(true), 350),
      setTimeout(() => {
        busy.current = false
        setTyping(false)
        setLines((l) => [...l, { id: nextId.current++, from: 'me', text: FAQ[i].a }])
      }, 1350),
    )
  }, [])

  useEffect(() => {
    const waiting = timers.current
    return () => waiting.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (!chatRef.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      timers.current.push(setTimeout(() => ask(0), 700))
    }, { threshold: 0.6 })
    observer.observe(chatRef.current)
    return () => observer.disconnect()
  }, [ask])

  /* Follow the newest message inside the chat, never the page. */
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' })
  }, [lines, typing])

  return (
    <section className="band-navy faq-band">
      <div className="wrap faq">
        <div>
          <h2>Ask me anything</h2>
          <p className="lede soft">The things people really want to know before they hire someone.</p>
          <ul className="faq-list">
            {FAQ.map((f, i) => (
              <li key={f.q}>
                <button type="button" data-asked={asked.includes(i)} aria-disabled={typing} onClick={() => ask(i)}>{f.q}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="qa">
          <div className="qa-top">
            <span><Image src="/images/founder.webp" alt="" width={540} height={700} unoptimized /></span>
            <p><b>Aftab</b>{typing ? 'typing…' : 'Stackwork'}</p>
          </div>
          <div className="qa-lines" ref={chatRef} role="log" aria-label="Answers" tabIndex={0}>
            {lines.map((l) => <p key={l.id} data-from={l.from}>{l.text}</p>)}
            {typing && <p data-from="me" className="qa-dots" aria-hidden="true"><i /><i /><i /></p>}
          </div>
          <a className="qa-own" href={whatsappLink('Hi Stackwork, I have a question.')} target="_blank" rel="noreferrer">
            <span>Ask your own question</span><b>WhatsApp</b>
          </a>
        </div>
      </div>
    </section>
  )
}
