/* ============================================
   CONTACT FORM
   Sends through EmailJS with the same template
   fields as before, so the EmailJS template needs
   no changes.
   ============================================ */
'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { sendGAEvent } from '@next/third-parties/google'
import { SERVICES, SITE, whatsappLink } from '@/content/site'

type Errors = Record<string, string>

const required: Record<string, string> = {
  from_name:            'Enter your name.',
  reply_to:             'Enter your email address.',
  business_description: 'Tell us what your business does.',
  message:              'Tell us what you need.',
}

function validate(data: Record<string, string>): Errors {
  const errors: Errors = {}
  for (const [name, message] of Object.entries(required)) {
    if (!data[name]) errors[name] = message
  }
  if (data.reply_to && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.reply_to)) {
    errors.reply_to = 'Enter an email address like name@company.com.'
  }
  return errors
}

export default function ContactForm() {
  /* "Get a quote for this" on the services page links here with ?service= */
  const slug      = useSearchParams().get('service')
  const preselect = SERVICES.find((s) => s.slug === slug)?.title ?? ''

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [draft,  setDraft]  = useState('')
  const sentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus()
  }, [status])

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return

    const form = e.currentTarget
    const data: Record<string, string> = {}
    new FormData(form).forEach((v, k) => { data[k] = String(v).trim() })

    /* Hidden field: people never see it, bots fill it in. */
    const { company_site: trap, ...fields } = data
    if (trap) { setStatus('sent'); return }

    const found = validate(fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const { default: emailjs } = await import('@emailjs/browser')
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        fields,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      )
      setStatus('sent')
      sendGAEvent('event', 'generate_lead', { service: fields.service || 'not specified' })
    } catch {
      /* Keep what they typed and offer to send it on WhatsApp instead. */
      setDraft(`Hi Stackwork, I'm ${fields.from_name}. ${fields.business_description}\n\n${fields.message}`)
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="sent" ref={sentRef} tabIndex={-1} role="status">
        <h2>Request sent</h2>
        <p>We’ll reply by email within 24 hours to arrange your free discovery call.</p>
        <button type="button" className="btn btn-navy" onClick={() => setStatus('idle')}>
          Send another request
        </button>
      </div>
    )
  }

  const invalid = (name: string) =>
    errors[name] ? { 'aria-invalid': true, 'aria-describedby': `${name}-error` } : {}
  const error = (name: string) =>
    errors[name] ? <p className="field-error" id={`${name}-error`}>{errors[name]}</p> : null

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="from_name">Your name</label>
        <input id="from_name" name="from_name" autoComplete="name" maxLength={120} required {...invalid('from_name')} />
        {error('from_name')}
      </div>

      <div className="field">
        <label htmlFor="reply_to">Email address</label>
        <input id="reply_to" name="reply_to" type="email" autoComplete="email" maxLength={200} required {...invalid('reply_to')} />
        {error('reply_to')}
      </div>

      <div className="field">
        <label htmlFor="business_name">Business name <span>(optional)</span></label>
        <input id="business_name" name="business_name" autoComplete="organization" maxLength={160} />
      </div>

      <div className="field">
        <label htmlFor="country">Country <span>(optional)</span></label>
        <input id="country" name="country" autoComplete="country-name" maxLength={80} />
      </div>

      <div className="field">
        <label htmlFor="service">What you need <span>(optional)</span></label>
        <select id="service" name="service" defaultValue={preselect}>
          <option value="">Choose a service</option>
          {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="budget">Budget in mind <span>(optional)</span></label>
        <input id="budget" name="budget" maxLength={80} />
      </div>

      <div className="field wide">
        <label htmlFor="business_description">What does your business do?</label>
        <textarea id="business_description" name="business_description" rows={2} maxLength={1500} required {...invalid('business_description')} />
        {error('business_description')}
      </div>

      <div className="field wide">
        <label htmlFor="message">What do you want to build or fix?</label>
        <textarea id="message" name="message" rows={5} maxLength={4000} required {...invalid('message')} />
        {error('message')}
      </div>

      <div className="trap" aria-hidden="true">
        <label htmlFor="company_site">Leave this empty</label>
        <input id="company_site" name="company_site" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'failed' && (
        <div className="notice wide" role="alert">
          Your request didn’t send. Try again,{' '}
          <a href={whatsappLink(draft)} target="_blank" rel="noreferrer">send it on WhatsApp</a>, or
          email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </div>
      )}

      <div className="wide">
        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending request' : 'Send request'}
        </button>
      </div>
    </form>
  )
}
