import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ReachReply – AI Sales Agent for Real Estate',
  description:
    'Train an AI agent on your projects, inventory, and sales data in minutes — so every lead gets an instant, intelligent response.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body style={{ fontFamily: 'var(--font-geist), sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
