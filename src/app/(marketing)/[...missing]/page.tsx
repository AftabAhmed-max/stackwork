/* Catches every URL no other route matches, so the 404 page keeps the
   site's navigation. (The app has two root layouts, so Next.js has no
   single layout to put a global 404 in.) */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

export const metadata: Metadata = { title: 'Page not found' }

export default function Missing() {
  notFound()
}
