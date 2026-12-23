/* Catches every URL no other route matches, so the 404 page keeps the
   site's navigation. (The app has two root layouts, so Next.js has no
   single layout to put a global 404 in.) */
import { notFound } from 'next/navigation'

export default function Missing() {
  notFound()
}
