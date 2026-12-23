'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>This page didn’t load</h1>
        <p className="lede" style={{ color: 'var(--on-navy)' }}>
          Try again. If it keeps happening, email stackworkhq@gmail.com.
        </p>
        <div className="actions" style={{ marginTop: 36 }}>
          <button type="button" className="btn btn-primary" onClick={reset}>Try again</button>
        </div>
      </div>
    </section>
  )
}
