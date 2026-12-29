import type { NextConfig } from 'next'
import { SAMPLE_HEADERS, SECURITY_HEADERS } from './src/lib/security-headers'

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    // Any device on the home Wi-Fi. Only affects `npm run dev`, never the live site.
    '192.168.*.*', '10.*.*.*',
    'nodical-frowstily-jacques.ngrok-free.dev',
  ],
  // Fewer build workers on a local PC, so builds don't run out of memory.
  experimental: process.env.VERCEL ? {} : { cpus: 2 },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Apply the shared security headers to MARKETING + all non-portal
  // routes. Portal routes (/portal/*, /api/portal/*) get the identical
  // suite from src/proxy.ts, so this source pattern excludes them to
  // avoid duplicate headers. (L-04)
  async headers() {
    return [
      {
        source: '/((?!portal|api/portal|samples/).*)',
        headers: SECURITY_HEADERS,
      },
      // Same suite, but frameable by our own pages (wireframe demo).
      {
        source: '/samples/:path*',
        headers: SAMPLE_HEADERS,
      },
    ]
  },
}

export default nextConfig
