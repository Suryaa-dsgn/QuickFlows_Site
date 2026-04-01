import type { Metadata } from 'next'
import { PageHero }        from '@/components/sections/PageHero'
import { FinancialAgents } from '@/components/sections/FinancialAgents'
import { CTABanner }       from '@/components/sections/CTABanner'
import { Footer }          from '@/components/sections/Footer'

export const metadata: Metadata = {
  title:       'Financial Agents — Quickflows.ai',
  description: 'Four AI agents that close the books before you open them — invoice matching, collections, contract compliance, and deal screening.',
}

export default function FinancialPage() {
  return (
    <main>
      <PageHero
        eyebrow="Financial Operations"
        headingLine1="Four agents that close the books"
        headingEmphasis="before you open them."
        subheading="Invoice matching, collections, contract enforcement, and deal screening — all automated. Your team handles decisions, not data entry."
        primaryCTA={{ label: 'Book a demo', href: '/contact' }}
        secondaryCTA={{ label: 'See all agents ↓', href: '#financial-agents' }}
      />
      <FinancialAgents />
      <CTABanner />
      <Footer />
    </main>
  )
}
