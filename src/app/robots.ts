import type { MetadataRoute } from 'next'
import { SITE } from '@/content/site'

/* The portal is not disallowed here on purpose: its pages carry a
   noindex tag, and a crawler has to be able to read it to obey it. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules:   { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE.url}/sitemap.xml`,
  }
}
