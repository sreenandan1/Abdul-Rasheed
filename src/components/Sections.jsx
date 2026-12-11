import { useEffect, useRef } from 'react'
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
  ScrollManifesto,
  ShinyText,
  SpotlightCard
} from './MotionPrimitives.jsx'
import CoverflowCarousel from './CoverflowCarousel.jsx'

function paintProductRing(ring, phones, angle) {
  if (!ring) return

  ring.style.transform = `rotateY(${-angle}deg)`
  phones.forEach((phone, index) => {
    if (!phone) return
    const orientation = ((index * 90 - angle) % 360 + 360) % 360
    const facing = (1 + Math.cos((orientation * Math.PI) / 180)) / 2
    phone.style.filter = `brightness(${0.5 + facing * 0.5}) blur(${(1 - facing) * 1.2}px)`
  })
}

function ProductScreenRing({ product, onOpenGallery }) {
  const stageRef = useRef(null)
  const ringRef = useRef(null)
  const phoneRefs = useRef([])
  const angleRef = useRef(0)
  const dragRef = useRef(null)
  const hoveredRef = useRef(false)
  const resumeAfterDragRef = useRef(false)
  const suppressClickRef = useRef(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    let frame = 0
    let lastTime = 0

    const animate = (time) => {
      if (
        lastTime &&
        !dragRef.current &&
        (!hoveredRef.current || resumeAfterDragRef.current) &&
        !reduceMotion
      ) {
        angleRef.current -= ((time - lastTime) * 360) / 14000
      }
      lastTime = time
      paintProductRing(ringRef.current, phoneRefs.current, angleRef.current)
      frame = window.requestAnimationFrame(animate)
    }

    frame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frame)
  }, [reduceMotion])

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startAngle: angleRef.current,
      moved: false
    }
    suppressClickRef.current = false
    stageRef.current?.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 5) drag.moved = true
    if (!drag.moved) return

    resumeAfterDragRef.current = true
    suppressClickRef.current = true
    angleRef.current = drag.startAngle + delta * 0.5
    paintProductRing(ringRef.current, phoneRefs.current, angleRef.current)
  }

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    suppressClickRef.current = event.type === 'pointerup' && dragRef.current.moved
    dragRef.current = null
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      angleRef.current += event.key === 'ArrowLeft' ? -90 : 90
      paintProductRing(ringRef.current, phoneRefs.current, angleRef.current)
    }
  }

  return (
    <div
      ref={stageRef}
      className="product-ring-stage"
      role="group"
      aria-label={`${product.name} screenshots. Drag or use the arrow keys to rotate.`}
      tabIndex={0}
      onPointerEnter={() => { hoveredRef.current = true }}
      onPointerLeave={() => {
        hoveredRef.current = false
        resumeAfterDragRef.current = false
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <div className="product-ring" ref={ringRef}>
        {product.shots.map(([src, alt], index) => (
          <button
            key={src}
            ref={(node) => { phoneRefs.current[index] = node }}
            type="button"
            className="product-phone"
            style={{ '--phone-angle': `${index * 90}deg` }}
            onClick={() => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false
                return
              }
              onOpenGallery(index)
            }}
            aria-label={`View ${alt}`}
          >
            <span className="product-phone-frame">
              <img src={assetUrl(src)} alt="" loading="lazy" decoding="async" draggable="false" />
            </span>
            <span className="screen-caption">{alt}</span>
          </button>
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
                    src={assetUrl('./assets/portrait-abdul-rasheed.jpg')}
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
              <span>Founder &amp; CEO - WE 4 V Events &amp; Wave N Pixel Events</span>
              <span>Co-Founder- Kickform Sports Academy &amp; Ozfero Digital Solutions</span>
            </motion.p>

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
        <Reveal className="about-media" direction="left">
          <ParallaxFrame
            src={assetUrl('./assets/client-desk.jpg')}
            alt="Abdul Rasheed seated at his executive desk in Dubai"
            className="about-photo"
          />
        </Reveal>

        <Reveal className="about-content" direction="right">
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
        </Reveal>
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
              Founder and co-founder ventures across Dubai’s event, creative production, sports, and technology sectors.
            </p>
          </Reveal>
        </div>

        <div className="ventures-grid">
          {associations.map((a, idx) => (
            <Reveal key={a.name} delay={idx * 0.08} direction={idx % 2 === 0 ? 'left' : 'right'}>
              <SpotlightCard className={idx < 2 ? 'assoc-card venture-card venture-featured' : 'assoc-card venture-card'}>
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

          <Reveal delay={associations.length * 0.08} direction="right">
            <SpotlightCard className="assoc-card venture-card">
              <div className="assoc-card-top">
                <a
                  href={ozfero.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="venture-logo small"
                  title={`Visit ${ozfero.name}`}
                >
                  <img src={assetUrl(ozfero.logo)} alt={`${ozfero.name} logo`} loading="lazy" decoding="async" />
                </a>
                <span className="subtle-place">{ozfero.place}</span>
              </div>
              <h4>{ozfero.name}</h4>
              <p className="venture-role">{ozfero.role}</p>
              <p className="assoc-text">{ozfero.tagline}</p>
              <ul className="assoc-services">
                {ozfero.services.slice(0, 4).map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
              <a href={ozfero.url} target="_blank" rel="noopener noreferrer" className="text-link card-link">
                Visit Website ↗
              </a>
            </SpotlightCard>
          </Reveal>
        </div>

        <div className="partners-block">
          <div className="subsection-head">
            <Reveal as="h3" className="subsection-title" direction="left">
              Associated Partners &amp; Key Collaborators
            </Reveal>
          </div>
          <div className="partners-grid">
            {associatedPartners.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 0.05} direction={idx % 2 === 0 ? 'left' : 'right'}>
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
          </div>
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
              Explore the Attendance &amp; Payroll Application, a workforce management solution by Ozfero Digital Solutions.
            </p>
          </Reveal>
        </div>

        <div className="products-stack">
          {products.map((product, index) => (
            <Reveal key={product.id} direction={index % 2 === 0 ? 'left' : 'right'}>
              <SpotlightCard className="product-row product-showcase-card">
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

                <ProductScreenRing
                  product={product}
                  onOpenGallery={(index) => openGallery(product, index)}
                />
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
        <Reveal direction="right">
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
          <p>© 2026 Abdul Rasheed. Founder &amp; CEO (WE4V Events LLC, Wave N Pixel Events Management) · Co-Founder (Kickform Sports Academy, Ozfero Digital Solutions).</p>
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
