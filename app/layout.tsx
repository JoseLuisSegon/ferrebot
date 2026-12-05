import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FerreBot Control Room',
  description: 'Academic fixed-fixture order review simulator for Mexican ferreterías.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-background">
      <body className="antialiased">
        <nav aria-label="FerreBot navigation" className="flex flex-wrap gap-4 border-b px-5 py-3 text-sm">{[['/','Home / Demo / Dashboard'],['/pricing','Pricing'],['/about','Defense'],['/launch','Distribution'],['/docs','Evidence & roadmap']].map(([href,label])=><Link key={href} href={href} className="underline underline-offset-4">{label}</Link>)}</nav>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
