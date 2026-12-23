import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>This page doesn’t exist</h1>
        <p className="lede" style={{ color: 'var(--on-navy)' }}>
          The link may be old or mistyped. These will get you back on track.
        </p>
        <div className="actions" style={{ marginTop: 36 }}>
          <Link href="/" className="btn btn-primary">Go to the home page</Link>
          <Link href="/services" className="btn btn-secondary">See our services</Link>
        </div>
      </div>
    </section>
  )
}
