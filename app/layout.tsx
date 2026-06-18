import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'realcx.ai – AI Voice Agent for Real Estate Sales',
  description:
    'AI voice agents that call, qualify, and capture every lead in under 60 seconds. Full conversations in Hindi, English, and regional languages. Seamless CRM sync. Built for real estate teams.',
  keywords: ['AI voice agent', 'real estate sales', 'lead qualification', 'proptech', 'sales automation', 'CRM integration', 'India real estate'],
  icons: {
    icon: '/Fevicon.png',
    shortcut: '/Fevicon.png',
    apple: '/Fevicon.png',
  },
  openGraph: {
    title: 'realcx.ai – AI Voice Agent for Real Estate Sales',
    description: 'Call, qualify, and capture every lead in under 60 seconds. Built for real estate teams across India.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'realcx.ai – AI Voice Agent for Real Estate Sales',
    description: 'Call, qualify, and capture every lead in under 60 seconds. Built for real estate teams across India.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: 'HelveticaNowDisplay, var(--font-inter), ui-sans-serif, system-ui, sans-serif' }}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {children}
      </body>
    </html>
  )
}
