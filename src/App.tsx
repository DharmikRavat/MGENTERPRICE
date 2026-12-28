import React, { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { CinematicLogoOverlay } from './components/CinematicLogo'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { ProductsSection } from './components/ProductsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ProcessSection } from './components/ProcessSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introDone, setIntroDone] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [dockLogoVisible, setDockLogoVisible] = useState(false)
  const [preselectedService, setPreselectedService] = useState('')

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
    setIntroDone(true)
  }, [])

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setIntroDone(false)
    setShowIntro(true)
  }, [])

  const handleEnquire = useCallback((item: string) => {
    setPreselectedService(item)
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active nav section
  useEffect(() => {
    const ids = ['home', 'about', 'services', 'products', 'projects', 'process', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080A0D] text-white">
        {/* Cinematic 6-Scene 3D Logo Reveal */}
        <CinematicLogoOverlay
          active={showIntro}
          onComplete={handleIntroComplete}
          onSkip={handleIntroComplete}
        />

        {/* Sticky Transparent-to-Dark Navigation Bar */}
        <Navbar
          onReplayIntro={handleReplayIntro}
          scrolled={scrolled}
          activeSection={activeSection}
          dockLogoVisible={dockLogoVisible}
        />

        {/* Main Page Flow */}
        <main>
          <HeroSection introDone={introDone} onDockChange={setDockLogoVisible} />
          <AboutSection />
          <ServicesSection onEnquireService={handleEnquire} />
          <ProductsSection onEnquireProduct={handleEnquire} />
          <ProjectsSection />
          <ProcessSection />
          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  )
}
