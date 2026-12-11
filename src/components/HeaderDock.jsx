import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { assetUrl, book } from '../data.js'
import { Magnetic } from './MotionPrimitives.jsx'

const NAV_ITEMS = [
  { id: 'about', label: 'About', route: './about/' },
  { id: 'companies', label: 'Ventures', route: './ventures/' },
  { id: 'products', label: 'Products', route: './products/' },
  { id: 'moments', label: 'Moments', route: './moments/' },
  { id: 'contact', label: 'Contact', route: './contact/' }
]

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return <motion.div className="scroll-hairline" style={{ scaleX }} aria-hidden="true" />
}

export function ClassicHeader({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`classic-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="shell nav-inner">
        <a
          className="wordmark"
          href={assetUrl('./')}
          onClick={(e) => onNavigate(e, 'top', './')}
        >
          Abdul <em className="serif-accent">Rasheed</em>
        </a>

        <nav className="nav-links" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={assetUrl(item.route)}
              onClick={(e) => onNavigate(e, item.id, item.route)}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta-wrap">
          <Magnetic
            className="btn-ivory small"
            href={book}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Meeting
          </Magnetic>
        </div>
      </div>
    </header>
  )
}

export function MobileDock({ activeSection, onNavigate }) {
  const dockItems = [
    {
      id: 'top',
      route: './',
      label: 'Home',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M9 22V12h6v10" />
        </svg>
      )
    },
    {
      id: 'about',
      route: './about/',
      label: 'About',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
        </svg>
      )
    },
    {
      id: 'companies',
      route: './ventures/',
      label: 'Ventures',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      )
    },
    {
      id: 'products',
      route: './products/',
      label: 'Products',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <circle cx="12" cy="18" r="0.8" fill="currentColor" />
        </svg>
      )
    }
  ]

  return (
    <nav className="mobile-dock" aria-label="Mobile Navigation">
      {dockItems.map((item) => {
        const active = activeSection === item.id
        return (
          <a
            key={item.id}
            href={assetUrl(item.route)}
            onClick={(e) => onNavigate(e, item.id, item.route)}
            className={`dock-link ${active ? 'is-active' : ''}`}
          >
            <span className="dock-icon">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        )
      })}
      <a
        href={book}
        target="_blank"
        rel="noopener noreferrer"
        className="dock-link dock-book"
      >
        <span className="dock-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </span>
        <span>Book</span>
      </a>
    </nav>
  )
}
