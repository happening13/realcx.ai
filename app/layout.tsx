import type { Metadata, Viewport } from 'next'
import { Inter, Noto_Sans_Telugu } from 'next/font/google'
import CalEmbedInit from '@/components/cal-embed-init'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '700'],
})

const notoSansTelugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  variable: '--font-telugu',
  display: 'swap',
  weight: ['400', '700'],
})

const SITE_URL = 'https://realcx.ai'
const SITE_NAME = 'realcx.ai'
const TITLE = 'AI Voice Agent for Real Estate | AI Sales Agent & Lead Qualification'
const DESCRIPTION =
  'realcx.ai is an AI voice agent for real estate that calls, qualifies, and books appointments for every lead in under 60 seconds. AI sales agent for real estate lead qualification and AI appointment booking, in Hindi, English, and regional languages, with seamless CRM sync.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | realcx.ai',
  },
  description: DESCRIPTION,
  keywords: [
    'AI Voice Agent for Real Estate',
    'AI Sales Agent',
    'Real Estate Lead Qualification',
    'AI Appointment Booking',
    'AI voice agent',
    'real estate sales automation',
    'proptech',
    'CRM integration',
    'site visit booking automation',
    'India real estate',
  ],
  authors: [{ name: 'realcx.ai' }],
  creator: 'realcx.ai',
  publisher: 'realcx.ai',
  category: 'technology',
  applicationName: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_US',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000d10',
  colorScheme: 'light',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'realcx.ai',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  description: DESCRIPTION,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Remington Dr',
    addressLocality: 'Edison',
    addressRegion: 'NJ',
    postalCode: '08820',
    addressCountry: 'US',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+91-81063-55111',
      areaServed: ['IN', 'US', 'AE'],
      availableLanguage: ['English', 'Hindi', 'Telugu', 'Kannada', 'Arabic'],
    },
  ],
}

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSansTelugu.variable}`}>
      <body style={{ fontFamily: "'HelveticaNowDisplay', var(--font-inter), 'Inter', 'Neue Haas Grotesk Display', ui-sans-serif, system-ui, sans-serif" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <CalEmbedInit />
        {children}
      </body>
    </html>
  )
}
