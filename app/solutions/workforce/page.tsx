import type { Metadata } from 'next'
import { PageHero }        from '@/components/sections/PageHero'
import { WorkforceAgents } from '@/components/sections/WorkforceAgents'
import { CTABanner }       from '@/components/sections/CTABanner'
import { Footer }          from '@/components/sections/Footer'

export const metadata: Metadata = {
  title:       'Workforce Agents — Quickflows.ai',
  description: 'Seven AI agents that handle every shift, credential, and staffing decision — from the 6am callout to the last shift of the month.',
}

export default function WorkforcePage() {
  return (
    <main>
      <PageHero
        eyebrow="Workforce Agents"
        headingLine1="Seven agents. One workforce that"
        headingEmphasis="runs itself."
        subheading="From the 6am callout to the last shift of the month — Quickflows covers every gap, credential expiry, and scheduling conflict before you notice it."
        primaryCTA={{ label: 'Book a demo', href: '/contact' }}
        secondaryCTA={{ label: 'See all agents ↓', href: '#workforce-agents' }}
      />
      <WorkforceAgents />
      <CTABanner />
      <Footer />
    </main>
  )
}
