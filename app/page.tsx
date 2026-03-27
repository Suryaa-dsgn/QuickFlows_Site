import { Hero } from '@/components/sections/Hero'
import { LogoMarquee } from '@/components/sections/LogoMarquee'
import { PlatformOverview } from '@/components/sections/PlatformOverview'
import { WorkforceAgents } from '@/components/sections/WorkforceAgents'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LogoMarquee />
      <PlatformOverview />
      <WorkforceAgents />
    </main>
  )
}
