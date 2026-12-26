/* ============================================
   CONTACT FORM
   A short conversation instead of a long form. The
   founder character stands behind the card, asks each
   question and reacts to the answers. Every finished
   step fills one bar of the logo behind him.

   Sends through EmailJS with the same template fields
   as before. The WhatsApp number is written into the
   message, so the template needs no changes.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { sendGAEvent } from '@next/third-parties/google'
import FounderCharacter from '@/components/sections/about/FounderCharacter'
import PhoneField from '@/components/sections/contact/PhoneField'
import { DIAL_CODES, findCountry, type DialCode } from '@/content/dial-codes'
import { SERVICES, whatsappLink } from '@/content/site'

const EMPTY = { from_name: '', country: '', service: '', message: '', whatsapp: '', reply_to: '' }
type Values = typeof EMPTY
type Field  = keyof Values
type Errors = Partial<Record<Field, string>>

const STEPS  = ['About you', 'What you need', 'Where to reply']
const UNSURE = 'Not sure yet'

const CHOICES = [
  ...SERVICES.map((s) => ({ key: s.slug, value: s.title, label: s.short })),
  { key: 'unsure', value: UNSURE, label: UNSURE },
]

/* What he says when a service is picked. */
const REACTIONS: Record<string, string> = {
  'websites':         'A website. Good choice.',
  'ecommerce':        'An online store. Let’s get you selling.',
  'booking':          'Bookings without the back and forth. Nice.',
  'business-systems': 'One place to run it all. I like it.',
  'unsure':           'No problem. We’ll work it out together.',
}

/* The number without its country code, spaces or a leading zero. */
const local = (v: string) => v.replace(/\D/g, '').replace(/^0+/, '')

function phoneError(v: string, c: DialCode) {
  const n = local(v).length
  if (!n) return 'Enter your WhatsApp number.'
  if (/[^\d\s()+.-]/.test(v)) return 'Use numbers only.'
  if (c.digits && n !== c.digits) return `Numbers in ${c.name} have ${c.digits} digits. This one has ${n}. Is the country right?`
  if (n < 5 || n + c.code.length > 15) return 'Check the number. It looks too short or too long.'
  return ''
}
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function check(step: number, v: Values, dial: DialCode): Errors {
  const errors: Errors = {}
  if (step === 0 && !v.from_name.trim()) errors.from_name = 'Enter your name.'
  if (step === 1 && !v.service)          errors.service   = 'Pick one to continue. “Not sure yet” is fine too.'
  if (step === 2) {
    const wrong = phoneError(v.whatsapp, dial)
    if (wrong) errors.whatsapp = wrong
    if (v.reply_to.trim() && !isEmail(v.reply_to.trim())) errors.reply_to = 'Enter an email address like name@company.com, or leave it empty.'
  }
  return errors
}

export default function ContactForm() {
  /* "Get a quote for this" on the services page links here with ?service= */
  const slug      = useSearchParams().get('service')
  const preselect = SERVICES.find((s) => s.slug === slug)?.title ?? ''

  const [values, setValues] = useState<Values>({ ...EMPTY, service: preselect })
  const [picked, setPicked] = useState<DialCode | null>(null)
  const [step,   setStep]   = useState(0)
  const [back,   setBack]   = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [shake,  setShake]  = useState(0)

  const formRef = useRef<HTMLFormElement>(null)
  const sentRef = useRef<HTMLDivElement>(null)
  const moved   = useRef(false)

  /* After a step change, put the cursor in the first field. */
  useEffect(() => {
    if (!moved.current) return
    formRef.current?.querySelector<HTMLElement>('[data-first]')?.focus({ preventScroll: true })
  }, [step])

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus({ preventScroll: true })
  }, [status])

  /* Start from the country they typed in step 1, otherwise Kuwait. */
  const dial  = picked ?? findCountry(values.country) ?? DIAL_CODES[0]
  const phone = `+${dial.code} ${local(values.whatsapp)}`

  const first  = values.from_name.trim().split(/\s+/)[0].slice(0, 16)
  const choice = CHOICES.find((c) => c.value === values.service)

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const go = (to: number) => {
    moved.current = true
    setBack(to < step)
    setErrors({})
    setStep(to)
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return

    const found = check(step, values, dial)
    setErrors(found)
    const wrong = Object.keys(found)[0]
    if (wrong) {
      setShake((n) => n + 1)
      e.currentTarget.querySelector<HTMLElement>(`[name="${wrong}"]`)?.focus()
      return
    }
    if (step < STEPS.length - 1) { go(step + 1); return }

    /* Hidden field: people never see it, bots fill it in. */
    if (new FormData(e.currentTarget).get('company_site')) { setStatus('sent'); return }

    setStatus('sending')
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()])) as Values
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          ...v,
          whatsapp:             phone,
          /* The template's first line and its Reply button use these two names. */
          name:                 v.from_name,
          email:                v.reply_to,
          country:              v.country || '-',
          message:              `WhatsApp: ${phone}\nOpen chat: https://wa.me/${phone.replace(/\D/g, '')}\n\n${v.message || 'No description given.'}`,
          /* Not asked any more, still in the email template. */
          business_name:        '-',
          budget:               '-',
          business_description: '-',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      )
      setStatus('sent')
      sendGAEvent('event', 'generate_lead', { service: v.service })
    } catch (reason) {
      /* Shows in the browser console, so a lost email connection is easy to spot. */
      console.error('Contact form: EmailJS did not send.', reason)
      setStatus('failed')
    }
  }

  function restart() {
    setValues({ ...EMPTY })
    setPicked(null)
    setStatus('idle')
    go(0)
  }

  /* What the character is saying. The key replays the pop when the line changes. */
  const [lineKey, line] =
    status === 'sent'    ? ['sent',    `Got it, ${first}. Talk soon!`]
    : status === 'sending' ? ['sending', 'Sending it now…']
    : status === 'failed'  ? ['failed',  'That didn’t send. Let’s try another way.']
    : step === 0 ? (first ? ['hello', `Nice to meet you, ${first}.`] : ['ask-name', 'Hi, I’m Aftab. What’s your name?'])
    : step === 1 ? (choice ? [choice.key, REACTIONS[choice.key]] : ['ask-need', `So ${first}, what do you need?`])
    : !phoneError(values.whatsapp, dial) ? ['ready', `Perfect. That’s all I need, ${first}.`]
    : ['ask-reply', 'Last one. Where should I reply?']

  const filled = status === 'sent' ? STEPS.length : step

  const invalid = (name: Field) =>
    errors[name] ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` } : {}
  const error = (name: Field) =>
    errors[name] ? <p className="field-error" id={`${name}-error`} role="alert">{errors[name]}</p> : null
  const input = (name: Field, label: ReactNode, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={values[name]} onChange={(e) => set(name, e.target.value)} {...props} {...invalid(name)} />
      {error(name)}
    </div>
  )
  const optional = <span>(optional)</span>

  return (
    <div className="ask" data-status={status}>
      <div className="ask-top" aria-hidden="true">
        <div className="ask-bars">
          {STEPS.map((s, i) => <i key={s} data-on={i < filled} />)}
        </div>
        <div className="ask-me"><FounderCharacter /><div key={lineKey} className="ask-nod" /></div>
        <p className="ask-bubble" key={`${lineKey}-${shake}`} data-shake={shake > 0 && Object.values(errors).some(Boolean)}>{line}</p>
      </div>

      {status === 'sent' ? (
        <div className="ask-card ask-sent" ref={sentRef} tabIndex={-1} role="status">
          <div className="burst" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={{
                '--x': `${Math.round(Math.cos(i * 2.4) * (150 + (i % 5) * 55))}px`,
                '--y': `${Math.round(-120 - (i % 6) * 42)}px`,
                '--r': `${(i % 2 ? 1 : -1) * (160 + i * 23)}deg`,
                '--w': `${14 + (i % 4) * 8}px`,
                '--c': ['#FF6B35', '#B9502F', '#86909F', '#0D1B3E'][i % 4],
                '--t': `${(i % 7) * 40}ms`,
              } as CSSProperties} />
            ))}
          </div>
          <h2>Request sent</h2>
          <p>We’ll message you on WhatsApp within 24 hours.</p>
          <dl>
            <div><dt>Name</dt><dd>{values.from_name}</dd></div>
            <div><dt>What you need</dt><dd>{values.service}</dd></div>
            <div><dt>WhatsApp</dt><dd>{phone}</dd></div>
          </dl>
          <button type="button" className="btn btn-outline" onClick={restart}>Send another request</button>
        </div>
      ) : (
        <form className="ask-card" ref={formRef} onSubmit={handleSubmit} noValidate>
          <p className="ask-count" aria-live="polite"><b>{STEPS[step]}</b><span>Step {step + 1} of {STEPS.length}</span></p>

          <div className="ask-step" key={step} data-back={back}>
            {step === 0 && (
              <>
                {input('from_name', 'Your name', { autoComplete: 'name', maxLength: 120, required: true, 'data-first': true } as object)}
                {input('country', <>Country {optional}</>, { autoComplete: 'country-name', maxLength: 80 })}
              </>
            )}

            {step === 1 && (
              <>
                <fieldset className="picks" {...(errors.service ? { 'aria-describedby': 'service-error' } : {})}>
                  <legend>What do you need?</legend>
                  {CHOICES.map((c, i) => (
                    <label key={c.key} className="pick">
                      <input
                        type="radio" name="service" value={c.value} checked={values.service === c.value}
                        onChange={() => set('service', c.value)}
                        data-first={(choice ? choice.key === c.key : i === 0) || undefined}
                      />
                      <span className="pick-art" data-art={c.key} aria-hidden="true">
                        {c.key === 'unsure' ? <b>?</b> : Array.from({ length: c.key === 'booking' ? 9 : 4 }, (_, n) => <i key={n} />)}
                      </span>
                      <span>{c.label}</span>
                    </label>
                  ))}
                </fieldset>
                {error('service')}
                <div className="field">
                  <label htmlFor="message">Describe what you want {optional}</label>
                  <textarea id="message" name="message" rows={2} maxLength={4000} value={values.message} onChange={(e) => set('message', e.target.value)} />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <PhoneField
                  country={dial} onCountry={(c) => { setPicked(c); setErrors((e) => ({ ...e, whatsapp: undefined })) }}
                  number={values.whatsapp} onNumber={(v) => set('whatsapp', v)}
                  error={errors.whatsapp}
                />
                {input('reply_to', <>Email {optional}</>, { type: 'email', autoComplete: 'email', maxLength: 200 })}
              </>
            )}
          </div>

          <div className="trap" aria-hidden="true">
            <label htmlFor="company_site">Leave this empty</label>
            <input id="company_site" name="company_site" tabIndex={-1} autoComplete="off" />
          </div>

          {status === 'failed' && (
            <div className="notice" role="alert">
              Your request didn’t send. Try again, or{' '}
              <a
                href={whatsappLink(`Hi Stackwork, I'm ${values.from_name}. I need: ${values.service}.${values.message ? `\n\n${values.message}` : ''}`)}
                target="_blank" rel="noreferrer"
              >send it on WhatsApp</a>.
            </div>
          )}

          <div className="ask-actions">
            {step > 0 && (
              <button type="button" className="btn btn-outline" onClick={() => { setStatus('idle'); go(step - 1) }} disabled={status === 'sending'}>Back</button>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending request' : step < STEPS.length - 1 ? 'Next' : 'Send request'}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
