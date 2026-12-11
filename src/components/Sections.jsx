import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'framer-motion'
import {
  aboutP2,
  aboutP3,
  aboutQuote,
  aboutText,
  assetUrl,
  associatedPartners,
  associations,
  book,
  dossierFacts,
  logos,
  moments,
  ozfero,
  phone,
  products,
  roles,
  statement,
  stats
} from '../data.js'
import {
  BlurText,
  HeroGoldDust,
  LUXE_EASE,
  Magnetic,
  MaskedRise,
  MetricCounter,
  ParallaxFrame,
  Reveal,
  RoleTicker,
  ScrollManifesto,
  ShinyText,
  SpotlightCard
} from './MotionPrimitives.jsx'
import CoverflowCarousel from './CoverflowCarousel.jsx'

function MobileCarousel({ children, className, label, count, autoAdvanceMs = 4200 }) {
  const carouselRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (count < 2) return undefined

    const mediaQuery = window.matchMedia('(max-width: 720px)')
    if (!mediaQuery.matches || paused) return undefined

    const timerId = window.setInterval(() => {
      const carousel = carouselRef.current
      if (!carousel) return
      const nextIndex = (activeIndex + 1) % count
      const item = carousel.children[nextIndex]
      if (item) {
        carousel.scrollTo({
          left: item.offsetLeft - (carousel.clientWidth - item.clientWidth) / 2,
          behavior: 'smooth'
        })
      }
    }, autoAdvanceMs)

    return () => window.clearInterval(timerId)
  }, [activeIndex, count, autoAdvanceMs, paused])

  const goTo = (index) => {
    const carousel = carouselRef.current
    if (!carousel) return
    const item = carousel.children[index]
    if (!item) return
    carousel.scrollTo({
      left: item.offsetLeft - (carousel.clientWidth - item.clientWidth) / 2,
      behavior: 'smooth'
    })
  }

  const handleScroll = () => {
    const carousel = carouselRef.current
    if (!carousel) return
    const center = carousel.scrollLeft + carousel.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Number.POSITIVE_INFINITY

    Array.from(carousel.children).forEach((item, index) => {
      const itemCenter = item.offsetLeft + item.clientWidth / 2
      const distance = Math.abs(center - itemCenter)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  return (
    <div className="mobile-carousel">
      <div
        ref={carouselRef}
        className={className}
        role="region"
        aria-label={label}
        onScroll={handleScroll}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        {children}
      </div>
      <div className="mobile-carousel-dots" role="group" aria-label={`Choose ${label}`}>
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            className={index === activeIndex ? 'is-active' : ''}
            aria-label={`Go to ${label} item ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  )
}

export function HeroSection({ onNavigate }) {
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 90, damping: 22 })
  const sy = useSpring(my, { stiffness: 90, damping: 22 })

  // Subtle multi-depth pointer parallax
  const bgX = useTransform(sx, [-0.5, 0.5], [10, -10])
  const bgY = useTransform(sy, [-0.5, 0.5], [7, -7])
  const photoX = useTransform(sx, [-0.5, 0.5], [-12, 12])
  const photoY = useTransform(sy, [-0.5, 0.5], [-8, 8])
  const chipX = useTransform(sx, [-0.5, 0.5], [-28, 28])
  const chipY = useTransform(sy, [-0.5, 0.5], [-20, 20])

  const handlePointerMove = (e) => {
    if (reduce) return
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5)
    my.set((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5)
  }

  const handlePointerLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      ref={heroRef}
      className="hero"
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-ui-backdrop" aria-hidden="true">
        <motion.div
          className="hero-skyline-parallax"
          style={reduce ? undefined : { x: bgX, y: bgY }}
        >
          <img
            src={assetUrl('./assets/hero-dubai-night.jpg')}
            alt=""
            className="hero-ui-bg-img"
            fetchPriority="high"
            decoding="async"
          />
        </motion.div>
      </div>

      <HeroGoldDust />

      <div className="shell hero-shell">
        <div className="hero-split-grid">
          {/* Left Column: Upward Clip-Path Reveal + Slow Zoom Double-Arch Portrait + Depth Chip */}
          <div className="hero-media-col">
            <motion.div
              className="hero-portrait-glow"
              aria-hidden="true"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease: LUXE_EASE }}
            />

            <motion.div
              className="hero-portrait-depth"
              style={reduce ? undefined : { x: photoX, y: photoY }}
            >
              <div className="hero-portrait-swing">
                <motion.div
                  className="hero-portrait-arch-ring"
                  aria-hidden="true"
                  initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.9, delay: 0.3, ease: LUXE_EASE }}
                />

                <motion.div
                  className="hero-portrait-card"
                  initial={
                    reduce
                      ? false
                      : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.4 }
                  }
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  transition={{ duration: 1.85, delay: 0.15, ease: LUXE_EASE }}
                >
                  <motion.img
                    src={assetUrl('./assets/client-standing.jpg')}
                    alt="Abdul Rasheed — Founder & CEO of WE 4 V Events and Wave N Pixel, Co-Founder of Kickform Sports Academy and Ozfero Digital Solutions"
                    fetchPriority="high"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.15 }}
                    animate={{ scale: 1.01 }}
                    transition={{ duration: 2.6, delay: 0.15, ease: LUXE_EASE }}
                  />
                  <div className="hero-portrait-vignette" aria-hidden="true" />
                  <motion.div
                    className="hero-portrait-caption"
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 1.05, ease: LUXE_EASE }}
                  >
                    <span className="hero-portrait-tag">Dubai, United Arab Emirates</span>
                    <strong>Abdul Rasheed</strong>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="hero-enterprises-chip-wrap"
              style={reduce ? undefined : { x: chipX, y: chipY }}
            >
              <motion.a
                href={assetUrl('./ventures/')}
                onClick={(e) => onNavigate(e, 'companies', './ventures/')}
                className="hero-enterprises-chip"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 1.35, ease: LUXE_EASE }}
              >
                <span className="chip-pulse-dot" aria-hidden="true" />
                <div className="chip-copy">
                  <strong>4 Enterprises</strong>
                  <span>Dubai · UAE</span>
                </div>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Self-Drawing Gold Line, Masked Name Rise, Slow Line-by-Line Fade */}
          <div className="hero-content-col">
            <p className="hero-kicker">
              <motion.span
                className="hero-kicker-line"
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, delay: 0.15, ease: LUXE_EASE }}
              />
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.55, ease: LUXE_EASE }}
              >
                <ShinyText>Executive Portfolio · Dubai, UAE</ShinyText>
              </motion.span>
            </p>

            <h1 className="hero-title">
              <MaskedRise delay={0.45} duration={1.35}>
                Abdul
              </MaskedRise>
              {' '}
              <em className="serif-accent">
                <MaskedRise delay={0.65} duration={1.35}>
                  Rasheed
                </MaskedRise>
              </em>
            </h1>

            <motion.p
              className="hero-subtitle"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.95, ease: LUXE_EASE }}
            >
              Founder &amp; CEO, WE 4 V Events &amp; Wave N Pixel &nbsp;·&nbsp; Co-Founder, Kickform Sports Academy &amp; Ozfero Digital Solutions
            </motion.p>

            <motion.div
              className="hero-role-line"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 1.2, ease: LUXE_EASE }}
            >
              <span className="role-tag">Dubai, UAE</span>
              <span className="role-sep" aria-hidden="true">/</span>
              <RoleTicker roles={roles} />
            </motion.div>

            <motion.p
              className="hero-statement"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.15, delay: 1.45, ease: LUXE_EASE }}
            >
              {statement}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 1.7, ease: LUXE_EASE }}
            >
              <Magnetic
                className="btn-ivory"
                href={book}
                target="_blank"
                rel="noopener noreferrer"
                strength={0.38}
              >
                Book a Meeting
              </Magnetic>
              <Magnetic
                className="btn-outline"
                href={assetUrl('./ventures/')}
                onClick={(e) => onNavigate(e, 'companies', './ventures/')}
                strength={0.38}
              >
                Explore Ventures
              </Magnetic>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="hero-metrics-bar"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.95, ease: LUXE_EASE }}
        >
          {stats.map((s) => (
            <div className="metric-cell" key={s.label}>
              <strong>
                <MetricCounter value={s.value} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function VenturesMarquee() {
  const row = [...logos, ...logos, ...logos, ...logos]

  return (
    <div className="quiet-marquee" aria-label="Ventures and Associations">
      <div className="marquee-track">
        {row.map((item, idx) => (
          <a
            key={`${item.name}-${idx}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="marquee-item"
            title={`Visit ${item.name}`}
          >
            <img src={assetUrl(item.src)} alt={idx < logos.length ? item.name : ''} />
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="shell about-grid">
        <Reveal className="about-media">
          <ParallaxFrame
            src={assetUrl('./assets/client-desk.jpg')}
            alt="Abdul Rasheed seated at his executive desk in Dubai"
            className="about-photo"
          />
        </Reveal>

        <div className="about-content">
          <Reveal className="section-eyebrow">
            <ShinyText>02 · Executive Identity</ShinyText>
          </Reveal>
          <h2 className="section-heading">
            <BlurText text="About" />
          </h2>

          <ScrollManifesto text={aboutText} />

          <Reveal delay={0.08}>
            <div className="about-paragraphs">
              <p>{aboutP2}</p>
              <p className="text-muted">{aboutP3}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <blockquote className="classic-quote">
              “{aboutQuote}”
            </blockquote>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="facts-strip">
              {dossierFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function VenturesSection() {
  return (
    <section className="section" id="companies">
      <div className="shell">
        <div className="section-header">
          <Reveal className="section-eyebrow">
            <ShinyText>03 · Enterprises &amp; Leadership</ShinyText>
          </Reveal>
          <h2 className="section-heading">
            <BlurText text="Companies & Ventures" />
          </h2>
          <Reveal delay={0.06}>
            <p className="section-sub">
              Primary business leadership in technology alongside professional associations across events and sports in the UAE.
            </p>
          </Reveal>
        </div>

        {/* Primary Venture: Ozfero Digital Solutions */}
        <Reveal>
          <SpotlightCard className="ozfero-panel">
            <div className="ozfero-main">
              <div className="venture-top-meta">
                <span className="subtle-label">{ozfero.badge}</span>
                <span className="subtle-place">{ozfero.place}</span>
              </div>

              <div className="venture-identity">
                <a
                  href={ozfero.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venture-logo"
                  title={`Visit ${ozfero.name}`}
                >
                  <img src={assetUrl(ozfero.logo)} alt="Ozfero Digital Solutions logo" loading="lazy" />
                </a>
                <div>
                  <h3>{ozfero.name}</h3>
                  <p className="venture-role">{ozfero.role}</p>
                </div>
              </div>

              <p className="venture-desc">{ozfero.tagline}</p>

              <div className="leadership-list">
                {ozfero.leadership.map((l) => (
                  <div className="leadership-row" key={l.name}>
                    <strong>{l.name}</strong>
                    <span>{l.role}</span>
                  </div>
                ))}
              </div>

              <p className="official-note">{ozfero.officialNote}</p>
            </div>

            <div className="ozfero-side">
              <div className="side-head">
                <span className="subtle-label">Services &amp; Capabilities</span>
                <a href={ozfero.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  ozfero.com ↗
                </a>
              </div>

              <ul className="clean-service-list">
                {ozfero.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              <div className="flagship-note">
                <span className="subtle-label">Flagship Product</span>
                <p>{ozfero.flagship}</p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Professional Associations: Clean 3-Column Classic Editorial Grid */}
        <div className="associations-block">
          <div className="subsection-head">
            <Reveal as="h3" className="subsection-title">
              Founded &amp; Co-Founded Enterprises
            </Reveal>
            <Reveal delay={0.05}>
              <p className="text-muted">
                Executive leadership across Dubai’s corporate events, luxury experiences, and sports development sectors.
              </p>
            </Reveal>
          </div>

          <MobileCarousel
            className="associations-three-col"
            label="Founded and co-founded enterprises"
            count={associations.length}
          >
            {associations.map((a, idx) => (
              <Reveal key={a.name} delay={idx * 0.08}>
                <SpotlightCard className="assoc-card">
                  <div className="assoc-card-top">
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="venture-logo small"
                      title={`Visit ${a.name}`}
                    >
                      <img src={assetUrl(a.logo)} alt={`${a.name} logo`} loading="lazy" />
                    </a>
                    <span className="subtle-place">{a.place}</span>
                  </div>

                  <h4>{a.name}</h4>
                  <p className="venture-role">{a.role}</p>
                  <p className="assoc-text">{a.text}</p>

                  <ul className="assoc-services">
                    {a.services.map((svc) => (
                      <li key={svc}>{svc}</li>
                    ))}
                  </ul>

                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link card-link"
                  >
                    Visit Website ↗
                  </a>
                </SpotlightCard>
              </Reveal>
            ))}
          </MobileCarousel>
        </div>

        {/* Associated Partners */}
        <div className="partners-block">
          <div className="subsection-head">
            <Reveal as="h3" className="subsection-title">
              Associated Partners &amp; Key Collaborators
            </Reveal>
          </div>
          <MobileCarousel
            className="partners-grid"
            label="Associated partners"
            count={associatedPartners.length}
            autoAdvanceMs={3200}
          >
            {associatedPartners.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 0.05}>
                <div className="partner-tile">
                  <div className="partner-avatar">
                    {p.image ? (
                      <img src={assetUrl(p.image)} alt={p.name} loading="lazy" decoding="async" />
                    ) : (
                      <span>{p.initials}</span>
                    )}
                  </div>
                  <div className="partner-meta">
                    <strong>{p.name}</strong>
                    <span>{p.role}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </MobileCarousel>
        </div>
      </div>
    </section>
  )
}

export function ProductsSection({ onOpenLightbox }) {
  const openGallery = (product, startIdx) => {
    const items = product.shots.map(([src, alt]) => ({
      src: assetUrl(src),
      alt,
      title: product.name,
      subtitle: alt,
      tag: product.platforms
    }))
    onOpenLightbox(items, startIdx)
  }

  return (
    <section className="section" id="products">
      <div className="shell">
        <div className="section-header">
          <Reveal className="section-eyebrow">
            <ShinyText>04 · Digital Platforms</ShinyText>
          </Reveal>
          <h2 className="section-heading">
            <BlurText text="Products by Ozfero" />
          </h2>
          <Reveal delay={0.06}>
            <p className="section-sub">
              Digital platforms engineered by Ozfero Digital Solutions. Select any screen to inspect it in detail.
            </p>
          </Reveal>
        </div>

        <div className="products-stack">
          {products.map((product) => (
            <Reveal key={product.id}>
              <SpotlightCard className="product-row">
                <div className="product-info">
                  <img
                    className="product-icon"
                    src={assetUrl(product.icon)}
                    alt={`${product.name} icon`}
                    loading="lazy"
                  />
                  <span className="subtle-label">{product.platforms}</span>
                  <h3>{product.name}</h3>
                  <p>{product.text}</p>
                </div>

                <MobileCarousel
                  className="product-screens"
                  label={`${product.name} screens`}
                  count={product.shots.length}
                >
                  {product.shots.map(([src, alt], idx) => (
                    <button
                      key={src}
                      type="button"
                      className="screen-btn"
                      onClick={() => openGallery(product, idx)}
                      aria-label={`View ${alt}`}
                    >
                      <div className="screen-frame">
                        <img src={assetUrl(src)} alt={alt} loading="lazy" decoding="async" />
                      </div>
                      <span className="screen-caption">{alt}</span>
                    </button>
                  ))}
                </MobileCarousel>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MomentsSection() {
  return (
    <section className="section" id="moments">
      <div className="shell">
        <div className="section-header">
          <Reveal className="section-eyebrow">
            <ShinyText>05 · Gallery &amp; Highlights</ShinyText>
          </Reveal>
          <h2 className="section-heading">
            <BlurText text="Moments" />
          </h2>
          <Reveal delay={0.06}>
            <p className="section-sub">
              Snapshots from Dubai Run on Sheikh Zayed Road, entrepreneurship podcasts, international exhibitions, and Team Ozfero.
            </p>
          </Reveal>
        </div>

        <CoverflowCarousel
          cards={moments.map((moment, index) => ({
            id: `moment-${index}`,
            number: String(index + 1).padStart(2, '0'),
            title: moment.title,
            text: moment.subtitle,
            src: assetUrl(moment.src),
            alt: moment.alt
          }))}
        />
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="section contact-block" id="contact">
      <div className="shell">
        <Reveal>
          <SpotlightCard className="contact-panel">
            <h2>
              Let’s build something <em className="serif-accent">meaningful.</em>
            </h2>
            <p className="contact-sub">
              Partnerships, custom software architecture, corporate events, or investment discussions across Dubai and India.
            </p>
            <div className="contact-actions">
              <Magnetic
                className="btn-ivory"
                href={book}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Meeting
              </Magnetic>
              <Magnetic className="btn-outline" href={`tel:${phone.replace(/\s/g, '')}`}>
                {phone}
              </Magnetic>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

export function FooterSection({ onNavigate }) {
  return (
    <footer className="classic-footer">
      <div className="shell footer-inner">
        <div className="footer-left">
          <strong className="footer-brand">Abdul Rasheed</strong>
          <p>© 2026 Abdul Rasheed. Founder &amp; CEO (WE 4 V Events, Wave N Pixel) · Co-Founder (Kickform Sports Academy, Ozfero Digital Solutions).</p>
        </div>

        <nav className="footer-nav" aria-label="Footer Navigation">
          <a href={assetUrl('./')} onClick={(e) => onNavigate(e, 'top', './')}>Home</a>
          <a href={assetUrl('./about/')} onClick={(e) => onNavigate(e, 'about', './about/')}>About</a>
          <a href={assetUrl('./ventures/')} onClick={(e) => onNavigate(e, 'companies', './ventures/')}>Ventures</a>
          <a href={assetUrl('./products/')} onClick={(e) => onNavigate(e, 'products', './products/')}>Products</a>
          <a href={assetUrl('./moments/')} onClick={(e) => onNavigate(e, 'moments', './moments/')}>Moments</a>
          <a href={assetUrl('./contact/')} onClick={(e) => onNavigate(e, 'contact', './contact/')}>Contact</a>
        </nav>
      </div>
    </footer>
  )
}
