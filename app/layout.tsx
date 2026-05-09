import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'rabbdev.studio | Jasa Pembuatan Website Modern & Premium',
  description: 'Membantu UMKM, brand, dan bisnis tampil profesional dengan website modern, cepat, dan premium. Jasa pembuatan website profesional dengan teknologi terkini.',
  keywords: ['jasa pembuatan website', 'website modern', 'web developer indonesia', 'rabbdev studio', 'website premium', 'landing page', 'web development'],
  authors: [{ name: 'rabbdev.studio' }],
  creator: 'rabbdev.studio',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://rabbdev.studio',
    siteName: 'rabbdev.studio',
    title: 'rabbdev.studio | Jasa Pembuatan Website Modern & Premium',
    description: 'Membantu UMKM, brand, dan bisnis tampil profesional dengan website modern, cepat, dan premium.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'rabbdev.studio | Jasa Pembuatan Website Modern & Premium',
    description: 'Membantu UMKM, brand, dan bisnis tampil profesional dengan website modern, cepat, dan premium.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
