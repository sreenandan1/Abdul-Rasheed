import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion'

export const LUXE_EASE = [0.19, 1, 0.22, 1]

export function Reveal({ children, delay = 0, y = 26, blur = true, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.08 })
  const [shown, setShown] = useState(false)
  const M = motion[as]

  useEffect(() => {
    if (shown || inView || reduce) {
      if (!shown) setShown(true)
      return
    }
    let rafId = 0
    const check = () => {
      rafId = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        setShown(true)
      }
    }
    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [shown, inView, reduce])

  const initialState = reduce
    ? false
    : { opacity: 0, y, filter: blur ? 'blur(6px)' : 'blur(0px)' }
  const visibleState = { opacity: 1, y: 0, filter: 'blur(0px)' }

  return (
    <M
      ref={ref}
      className={className}
      initial={initialState}
      animate={reduce || shown ? visibleState : initialState}
      transition={{ duration: 0.85, delay, ease: LUXE_EASE }}
    >
      {children}
    </M>
  )
}

/**
 * React-Bits-style BlurText: splits text into words and animates each word
 * from soft blur + vertical offset into razor-sharp focus.
 */
export function BlurText({ text, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const words = text.split(' ')

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  return (
    <span ref={ref} className={`blur-text ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="blur-text-word"
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
          transition={{ duration: 0.65, delay: delay + idx * 0.045, ease: LUXE_EASE }}
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  )
}

/**
 * React-Bits-style ShinyText: continuous metallic platinum/gold sheen sweep.
 */
export function ShinyText({ children, className = '' }) {
  return <span className={`shiny-text ${className}`}>{children}</span>
}

/**
 * Gentle continuous levitation container for floating Hero UI elements.
 */
export function FloatMotion({ children, className = '', distance = 7, duration = 6 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

/**
 * MaskedRise: slides text smoothly upward out of an overflow-hidden mask.
 */
export function MaskedRise({ children, className = '', delay = 0.45, duration = 1.35 }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <span className={className}>{children}</span>
  }

  return (
    <span className={`masked-rise-wrap ${className}`}>
      <motion.span
        className="masked-rise-inner"
        initial={{ y: '115%', opacity: 0.25 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration, delay, ease: LUXE_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * LetterWave: flips each character up in a smooth 3D wave.
 */
export function LetterWave({ text, className = '', baseDelay = 0.08, stepDelay = 0.038 }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  let charCursor = 0

  if (reduce) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={`letter-wave ${className}`} aria-label={text}>
      {words.map((word, wIdx) => {
        const letters = Array.from(word)
        return (
          <span className="letter-wave-word" key={`${word}-${wIdx}`} aria-hidden="true">
            {letters.map((char, cIdx) => {
              const delay = baseDelay + charCursor * stepDelay
              charCursor += 1
              return (
                <motion.span
                  key={`${wIdx}-${cIdx}-${char}`}
                  className="letter-wave-char"
                  initial={{ opacity: 0, y: 26, rotateX: 88, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  transition={{
                    duration: 0.72,
                    delay,
                    ease: LUXE_EASE
                  }}
                >
                  {char}
                </motion.span>
              )
            })}
            {wIdx < words.length - 1 && <span className="letter-wave-space">{'\u00A0'}</span>}
          </span>
        )
      })}
    </span>
  )
}

/**
 * HeroGoldDust: fine 24K gold dust motes floating continuously upward across the Hero.
 */
export function HeroGoldDust({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    let width = 0
    let height = 0
    let raf = 0
    let t = 0

    const count = window.innerWidth < 768 ? 28 : 54
    const motes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.8,
      vy: 0.00024 + Math.random() * 0.00048,
      swayAmp: 0.0001 + Math.random() * 0.0002,
      swayFreq: 0.45 + Math.random() * 1.0,
      alpha: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      bright: idx % 3 === 0
    }))

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      if (document.hidden && !reduce) return
      if (!reduce) t += 0.016

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]
        if (!reduce) {
          m.y -= m.vy
          m.x += Math.sin(t * m.swayFreq + m.phase) * m.swayAmp
          if (m.y < -0.04) {
            m.y = 1.04
            m.x = Math.random()
          }
          if (m.x < -0.02) m.x = 1.02
          if (m.x > 1.02) m.x = -0.02
        }

        const px = m.x * width
        const py = m.y * height
        const fadeEdge = Math.min(1, py / Math.max(80, height * 0.14), (height - py) / Math.max(60, height * 0.1))
        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.1 + m.phase)
        const a = Math.max(0, m.alpha * twinkle * fadeEdge)

        if (m.bright) {
          const glow = ctx.createRadialGradient(px, py, 0, px, py, m.r * 3.8)
          glow.addColorStop(0, `rgba(255, 240, 200, ${(a * 0.95).toFixed(3)})`)
          glow.addColorStop(0.45, `rgba(234, 185, 101, ${(a * 0.45).toFixed(3)})`)
          glow.addColorStop(1, 'rgba(234, 185, 101, 0)')
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(px, py, m.r * 3.8, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = `rgba(248, 222, 170, ${a.toFixed(3)})`
          ctx.beginPath()
          ctx.arc(px, py, m.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      if (reduce) return
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className={`hero-gold-dust ${className}`} aria-hidden="true" />
}

export function Magnetic({ children, className = '', href, onClick, strength = 0.34, ...rest }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 240, damping: 15, mass: 0.45 })
  const sy = useSpring(y, { stiffness: 240, damping: 15, mass: 0.45 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * strength)
    y.set((e.clientY - rect.top - rect.height / 2) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Tag = href ? motion.a : motion.button

  return (
    <Tag
      href={href}
      onClick={onClick}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SpotlightCard({ children, className = '', onClick }) {
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 160, damping: 18 })
  const sry = useSpring(ry, { stiffness: 160, damping: 18 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    ry.set((px - 0.5) * 6.5)
    rx.set((0.5 - py) * 6.5)
    el.style.setProperty('--spot-x', `${px * 100}%`)
    el.style.setProperty('--spot-y', `${py * 100}%`)
  }

  const handleLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`spotlight-card ${className}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1100 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}

export function RoleTicker({ roles }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length)
    }, 2800)
    return () => clearInterval(id)
  }, [roles.length])

  return (
    <span className="role-ticker-wrap" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          className="role-ticker-item"
          initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
          transition={{ duration: 0.45, ease: LUXE_EASE }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function ManifestoWord({ word, index, total, progress, reduce }) {
  const start = index / total
  const end = Math.min(1, (index + 1.4) / total)
  const opacity = useTransform(progress, [start, end], [0.22, 1])
  return <motion.span style={{ opacity: reduce ? 1 : opacity }}>{word} </motion.span>
}

export function ScrollManifesto({ text }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 86%', 'end 52%']
  })
  const words = text.split(' ')

  return (
    <p ref={ref} className="scroll-manifesto">
      {words.map((word, idx) => (
        <ManifestoWord
          key={`${word}-${idx}`}
          word={word}
          index={idx}
          total={words.length}
          progress={scrollYProgress}
          reduce={reduce}
        />
      ))}
    </p>
  )
}

export function ParallaxFrame({ src, alt, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <div ref={ref} className={`parallax-frame ${className}`}>
      <motion.img
        style={{ y, scale: 1.12 }}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

export function MetricCounter({ value }) {
  const [display, setDisplay] = useState(0)
  const isNumeric = /^\d+/.test(value)
  const num = isNumeric ? parseInt(value, 10) : null
  const suffix = isNumeric ? value.replace(/^\d+/, '') : ''

  useEffect(() => {
    if (!isNumeric) return
    const duration = 1400
    const startTime = performance.now()
    let raf = 0

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * num))
      if (progress < 1) raf = requestAnimationFrame(step)
      else setDisplay(num)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [num, isNumeric])

  if (!isNumeric) return <span>{value}</span>
  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}
