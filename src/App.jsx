'use client'

import useRevealAnimation from './hooks/useRevealAnimation'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import ServicesSection from './components/sections/ServicesSection'
import PortfolioSection from './components/sections/PortfolioSection'
import ContactSection from './components/sections/ContactSection'

export default function App() {
  const containerRef = useRevealAnimation()

  return (
    <div ref={containerRef}>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
