import type { Metadata } from 'next'
import { Instrument_Serif, Geist } from 'next/font/google'
import './globals.css'
import { LenisProvider }   from '@/components/providers/LenisProvider'
import { PageTransition }  from '@/components/providers/PageTransition'
import { Nav }             from '@/components/nav/Nav'

/* ── Fonts ── */
const instrumentSerif = Instrument_Serif({
  weight:   ['400'],
  style:    ['normal', 'italic'],
  subsets:  ['latin'],
  variable: '--font-display',
  display:  'swap',
})

const geist = Geist({
  weight:   ['300', '400', '500', '600'],
  subsets:  ['latin'],
  variable: '--font-ui',
  display:  'swap',
})

export const metadata: Metadata = {
  title: 'Quickflows.ai — AI-Powered Operations Automation',
  description:
    "Quickflows agents run across your workforce and your finances — catching missed shifts, flagging credential expirations, reconciling invoices, resolving disputes. Before anyone picks up a phone.",
  keywords: ['workforce automation', 'AI agents', 'operations automation', 'shift scheduling', 'healthcare staffing'],
  openGraph: {
    title:       'Quickflows.ai — AI-Powered Operations Automation',
    description: "When operations break, they're already handled.",
    url:         'https://quickflows.ai',
    siteName:    'Quickflows.ai',
    locale:      'en_US',
    type:        'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${geist.variable}`}>
      <body>
        <LenisProvider>
          <Nav />
          <PageTransition>
            {children}
          </PageTransition>
        </LenisProvider>
      </body>
    </html>
  )
}
