import { Hero }             from '@/components/sections/Hero'
import { LogoMarquee }      from '@/components/sections/LogoMarquee'
import { PlatformOverview } from '@/components/sections/PlatformOverview'
import { HowItWorks }       from '@/components/sections/HowItWorks'
import { StatsSection }     from '@/components/sections/StatsSection'
import { IndustriesSection} from '@/components/sections/IndustriesSection'
import { Testimonials }     from '@/components/sections/Testimonials'
import { CTABanner }        from '@/components/sections/CTABanner'
import { Footer }           from '@/components/sections/Footer'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LogoMarquee />
      <PlatformOverview />
      <HowItWorks />
      <StatsSection />
      <IndustriesSection />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  )
}
