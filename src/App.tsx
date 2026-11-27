import { AudienceSection } from './components/AudienceSection'
import { BuildsSection } from './components/BuildsSection'
import { ContactSection } from './components/ContactSection'
import { CourseSection } from './components/CourseSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { IntroSection } from './components/IntroSection'
import { NewsSection } from './components/NewsSection'
import { PhysicalAiSection } from './components/PhysicalAiSection'
import { ProductsSection } from './components/ProductsSection'
import { ServicesSection } from './components/ServicesSection'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { TeamSection } from './components/TeamSection'
import { WhySection } from './components/WhySection'
import { SiteEffects } from './components/SiteEffects'
import './App.css'

function App() {
  return (
    <>
      <SiteEffects />
      <SiteHeader />
      <main id="top">
        <IntroSection />
        <WhySection />
        <PhysicalAiSection />
        <ProductsSection />
        <CourseSection />
        <ServicesSection />
        <HowItWorksSection />
        <BuildsSection />
        <AudienceSection />
        <NewsSection />
        <TeamSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
