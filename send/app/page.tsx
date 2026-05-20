import Navbar from '@/components/layout/Navbar'
import IntroAnimation from '@/components/sections/IntroAnimation'
import HeroSection from '@/components/sections/HeroSection'
import MarqueeSection from '@/components/sections/MarqueeSection'
import StatsSection from '@/components/sections/StatsSection'
import HowItWorks from '@/components/sections/HowItWorks'
import PricingSection from '@/components/sections/PricingSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CtaSection from '@/components/sections/CtaSection'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <IntroAnimation />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeSection />
        <StatsSection />
        <HowItWorks />
        <PricingSection />
        <TestimonialsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
