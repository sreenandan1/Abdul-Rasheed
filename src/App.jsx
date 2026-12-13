import { useCallback, useEffect, useState } from 'react'
import AmbientBackdrop from './components/AmbientBackdrop.jsx'
import { ClassicHeader, MobileDock, ScrollProgress } from './components/HeaderDock.jsx'
import {
  AboutSection,
  ContactSection,
  FooterSection,
  HeroSection,
  MomentsSection,
  ServicesSection,
  VenturesMarquee,
  VenturesSection
} from './components/Sections.jsx'
import { assetUrl } from './data.js'

const SECTION_ROUTES = {
  about: 'about',
  ventures: 'companies',
  companies: 'companies',
  products: 'services',
  services: 'services',
  moments: 'moments',
  contact: 'contact'
}

const TRACKED_SECTIONS = ['top', 'about', 'companies', 'services', 'moments', 'contact']

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [activeSection, setActiveSection] = useState('top')
  const [heroVisible, setHeroVisible] = useState(true)

  const handleNavigate = useCallback((e, sectionId, routePath) => {
    e.preventDefault()
    scrollToSection(sectionId)
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      try {
        window.history.replaceState(null, '', assetUrl(routePath))
      } catch {
        // Ignore history errors in non-HTTP contexts
      }
    }
  }, [])

  useEffect(() => {
    const seg = window.location.pathname.replace(/\/+$/, '').split('/').filter(Boolean).pop()
    const targetId = SECTION_ROUTES[seg]
    if (targetId) {
      const id = setTimeout(() => scrollToSection(targetId), 140)
      return () => clearTimeout(id)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      setHeroVisible(Boolean(hero && hero.getBoundingClientRect().bottom > 74))

      const marker = window.scrollY + window.innerHeight * 0.34
      for (let i = TRACKED_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TRACKED_SECTIONS[i])
        if (el && el.offsetTop <= marker) {
          setActiveSection(TRACKED_SECTIONS[i])
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <ScrollProgress />
      <AmbientBackdrop />

      <ClassicHeader activeSection={activeSection} heroVisible={heroVisible} onNavigate={handleNavigate} />

      <main className="main-stage">
        <HeroSection onNavigate={handleNavigate} />
        <VenturesMarquee />
        <AboutSection />
        <VenturesSection />
        <ServicesSection />
        <MomentsSection />
        <ContactSection />
      </main>

      {/* <FooterSection onNavigate={handleNavigate} /> */}
      <MobileDock activeSection={activeSection} onNavigate={handleNavigate} />
    </>
  )
}
