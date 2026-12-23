/* ============================================
   BRAND KIT — optional add-on
   ============================================ */
import Image from 'next/image'

const includes = [
  'Brand guide',
  'Logo as PNG',
  'Favicon',
  'Social media profile, banner and post',
  'Business cards, front and back',
  'Multiple design directions',
]

export default function BrandKit() {
  return (
    <section className="band band-navy fit">
      <div className="wrap kit">
        <div>
          <h2>No logo yet? Add a brand kit</h2>
          <p className="lede soft">
            Everything you need to launch with a consistent look, in several directions to
            choose from. It’s optional, and only worth adding if you need it.
          </p>
          <ul className="ticks">
            {includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a href="/samples/forge-brand-kit-sample.zip" download className="btn btn-secondary">
            Download a sample kit
          </a>
        </div>
        <figure>
          <div className="kit-shots">
            <div><Image src="/samples/preview/forge_logo_kit1.png" alt="Forge logo, first direction" fill sizes="240px" /></div>
            <div><Image src="/samples/preview/forge_logo_kit2.png" alt="Forge logo, second direction" fill sizes="240px" /></div>
            <div><Image src="/samples/preview/forge_card_front_kit1.png" alt="Forge business card, front" fill sizes="(max-width: 960px) 60vw, 420px" /></div>
          </div>
          <figcaption className="soft">Two directions for Forge, a sample brand.</figcaption>
        </figure>
      </div>
    </section>
  )
}
