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
    'Porulon Technologies delivers AI solutions, IoT automation, full-stack web and mobile app development, cybersecurity services, and ML platforms. We also offer professional training courses in AI, cybersecurity, IoT, and full-stack development. Based in Coimbatore, India.',
  keywords: [
    'AI solutions',
    'AI solutions company',
    'AI software development',
    'artificial intelligence services',
    'Machine Learning platforms',
    'ML development company',
    'IoT automation',
    'IoT solutions provider',
    'Industrial IoT services',
    'smart automation solutions',
    'full-stack web development',
    'web application development company',
    'mobile app development',
    'iOS app development',
    'Android app development',
    'cross-platform mobile apps',
    'React Native development',
    'Flutter app development',
    'cybersecurity solutions',
    'cybersecurity services company',
    'penetration testing services',
    'security compliance consulting',
    'enterprise security solutions',
    'vulnerability assessment',
    'AI training courses',
    'machine learning training',
    'technology training programs',
    'AI certification courses',
    'cybersecurity training',
    'IoT training',
    'full-stack development bootcamp',
    'cloud platforms',
    'business process automation',
    'digital transformation services',
    'software consulting',
    'Coimbatore IT company',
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
    title: 'Porulon Technologies | AI Solutions, IoT Automation, Web & Mobile Apps, Cybersecurity & Training',
    description:
      'AI solutions, IoT automation, full-stack web & mobile app development, cybersecurity services, and professional technology training courses. Transform your business with Porulon Technologies.',
    images: [
      {
        url: '/images/hero-ai.jpg',
        width: 1200,
        height: 630,
        alt: 'Porulon Technologies - AI Solutions, IoT, Web Apps, Cybersecurity & Training',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Porulon Technologies | AI Solutions, IoT, Web & Mobile Apps, Cybersecurity & Training',
    description:
      'AI solutions, IoT automation, full-stack web & mobile app development, cybersecurity services, and professional technology training. Porulon Technologies.',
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
