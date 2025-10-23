import Header from '@/components/Header'
import Hero from '@/components/Hero'
import MeetAgents from '@/components/MeetAgents'
import Image from 'next/image'
import mainBg from '../public/image/asset 0.png'
import UseCasesSection from '@/components/UseCasesSection'
import PlatformSection from '@/components/PlatformSection'
import IntegrationsSection from '@/components/IntegrationsSection'
import CaseStudiesSection from '@/components/CaseStudiesSection'
import KeyBenefitsSection from '@/components/KeyBenefitsSection'
import EnterpriseSolutions from '@/components/EnterpriseSolutions'
import HeroNoCodeAgents from '@/components/HeroNoCodeAgents'
import SiteFooter from '@/components/SiteFooter'

export default function Home() {
  return (
    <>
      <div className="main relative min-h-screen overflow-hidden">
        {/* BG image layer */}
        <Image src={mainBg} alt="" fill priority className="object-cover -z-10" sizes="100vw" />
        {/* optional overlay for contrast */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-white/20" />

        <Header />
        <Hero />
      </div>

      <MeetAgents />
      <UseCasesSection />
      <PlatformSection />
      <IntegrationsSection />
      <CaseStudiesSection />
      <KeyBenefitsSection />
      <EnterpriseSolutions />
      <HeroNoCodeAgents />
      <SiteFooter />
    </>
  )
}
