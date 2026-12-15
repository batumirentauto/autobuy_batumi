import type { Metadata, Viewport } from 'next'
import React from 'react'
import { SITE_URL } from '@/lib/seo'
import { Analytics } from '@/components/Analytics'
import './globals.css'

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: 'SellPoint Batumi' }],
  creator: 'SellPoint Batumi',
  publisher: 'SellPoint Batumi',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="antialiased min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-500 selection:text-black">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
