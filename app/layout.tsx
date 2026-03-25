import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#050a14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://porulon.com'),
  title: {
    default: 'Porulon Technologies | AI, ML & Automation Solutions',
    template: '%s | Porulon Technologies',
  },
  description:
    'Porulon Technologies develops cutting-edge AI, Machine Learning, and automation-based software solutions, cloud platforms, and consultancy services to optimize business processes and train the next generation of tech leaders.',
  keywords: [
    'AI solutions',
    'Machine Learning',
    'automation software',
    'cloud platforms',
    'business process optimization',
    'AI consultancy',
    'ML development',
    'technology training',
    'Porulon Technologies',
    'artificial intelligence',
    'digital transformation',
    'AI research and development',
  ],
  authors: [{ name: 'Porulon Technologies' }],
  creator: 'Porulon Technologies',
  publisher: 'Porulon Technologies',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://porulon.com',
    siteName: 'Porulon Technologies',
    title: 'Porulon Technologies | AI, ML & Automation Solutions',
    description:
      'Developing cutting-edge AI, Machine Learning, and automation-based software solutions to optimize business processes across industries.',
    images: [
      {
        url: '/images/hero-ai.jpg',
        width: 1200,
        height: 630,
        alt: 'Porulon Technologies - AI & ML Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Porulon Technologies | AI, ML & Automation Solutions',
    description:
      'Developing cutting-edge AI, Machine Learning, and automation-based software solutions to optimize business processes across industries.',
    images: ['/images/hero-ai.jpg'],
  },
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
  icons: {
    icon: [
      {
        url: '/favicon.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon-192x192.png',
        type: 'image/png',
        sizes: '192x192',
      },
      {
        url: '/icon-512x512.png',
        type: 'image/png',
        sizes: '512x512',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
