import { useCallback, useEffect, useRef, useState } from 'react'
import { assetUrl } from '../data.js'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function CoverflowCarousel({
  cards,
  label = 'Moments and highlights',
  variant = 'default'
}) {
  const stageRef = useRef(null)
  const dragRef = useRef(null)
  const positionRef = useRef(0)
  const [pos, setPos] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const isServiceCarousel = variant === 'services'
  const count = cards.length
  const normalizeIndex = useCallback(
    (index) => ((index % count) + count) % count,
    [count]
  )
  const selectedIndex = normalizeIndex(Math.round(pos))

  const setPosition = useCallback((nextPosition) => {
    positionRef.current = nextPosition
    setPos(nextPosition)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateReducedMotion = () => setReducedMotion(mediaQuery.matches)
    updateReducedMotion()
    mediaQuery.addEventListener('change', updateReducedMotion)
    return () => mediaQuery.removeEventListener('change', updateReducedMotion)
  }, [])

  useEffect(() => {
    if (reducedMotion || paused || dragging || count < 2) return undefined

    if (isServiceCarousel) {
      const timeout = window.setTimeout(() => {
        setPosition(Math.round(positionRef.current) + 1)
      }, 5000)
      return () => window.clearTimeout(timeout)
    }

    const interval = window.setInterval(() => {
      const current = Math.round(positionRef.current)
      setPosition(current + 1)
    }, 4200)

    return () => window.clearInterval(interval)
  }, [count, dragging, isServiceCarousel, paused, reducedMotion, selectedIndex, setPosition])

  if (!count) return null

  const goTo = (index) => {
    const current = positionRef.current
    const normalized = normalizeIndex(index)
    const baseTurn = Math.round(current / count) * count
    let target = normalized + baseTurn
    if (target - current > count / 2) target -= count
    if (target - current < -count / 2) target += count
    setPosition(target)
  }
  const previous = () => goTo(Math.round(positionRef.current) - 1)
  const next = () => goTo(Math.round(positionRef.current) + 1)

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const stage = stageRef.current
    if (!stage) return

    const startPosition = normalizeIndex(positionRef.current)
    setPosition(startPosition)
    const card = event.target.closest('[data-card-index]')
    stage.setPointerCapture(event.pointerId)
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPos: startPosition,
      lastPosition: startPosition,
      lastTime: performance.now(),
      velocity: 0,
      cardIndex: card ? Number(card.dataset.cardIndex) : -1,
      moved: false
    }
    setDragging(true)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    const stage = stageRef.current
    if (!drag || drag.pointerId !== event.pointerId || !stage) return

    const dx = event.clientX - drag.startX
    if (Math.abs(dx) > 5) drag.moved = true
    const nextPosition = clamp(
      drag.startPos - dx / (stage.clientWidth * 0.42),
      -0.5,
      count - 0.5
    )
    const now = performance.now()
    const elapsed = Math.max(now - drag.lastTime, 1)
    drag.velocity = ((nextPosition - drag.lastPosition) / elapsed) * 100
    drag.lastPosition = nextPosition
    drag.lastTime = now
    setPosition(nextPosition)
  }

  const finishPointer = (event, allowTap = true) => {
    const drag = dragRef.current
    const stage = stageRef.current
    if (!drag || drag.pointerId !== event.pointerId || !stage) return

    dragRef.current = null
    setDragging(false)

    if (!drag.moved && allowTap) {
      if (drag.cardIndex >= 0 && drag.cardIndex !== selectedIndex) {
        goTo(drag.cardIndex)
        return
      }

      const bounds = stage.getBoundingClientRect()
      const stageX = (event.clientX - bounds.left) / bounds.width
      if (stageX < 0.18) {
        previous()
      } else if (stageX > 0.82) {
        next()
      } else if (drag.cardIndex >= 0) {
        goTo(drag.cardIndex)
      } else {
        goTo(Math.round(positionRef.current))
      }
      return
    }

    const momentum = reducedMotion ? 0 : drag.velocity * 1.2
    const target = Math.round(positionRef.current - momentum)
    goTo(target)
  }

  const handleLostPointerCapture = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    setDragging(false)
    const momentum = reducedMotion ? 0 : drag.velocity * 1.2
    goTo(Math.round(positionRef.current - momentum))
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      previous()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    }
  }

  return (
    <div
      className={`coverflow ${isServiceCarousel ? 'coverflow--services' : ''} ${dragging ? 'is-dragging' : ''} ${paused ? 'is-paused' : ''} ${reducedMotion ? 'is-reduced-motion' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={stageRef}
        className={`coverflow-stage ${isServiceCarousel ? 'coverflow-stage--services' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={(event) => finishPointer(event, false)}
        onLostPointerCapture={handleLostPointerCapture}
      >
        {cards.map((card, index) => {
          const rawOffset = index - pos
          const offset = ((rawOffset + count / 2) % count + count) % count - count / 2
          const distance = Math.abs(offset)
          const depth = Math.min(distance, 2)
          const radius = 520
          const angle = clamp(offset * 38, -67.5, 67.5)
          const scale = 1 - depth * 0.07

          return (
            <button
              key={card.id}
              type="button"
              data-card-index={index}
              className={`coverflow-card ${isServiceCarousel ? 'coverflow-card--services' : ''} ${index === selectedIndex ? 'is-active' : ''}`}
              style={{
                transform: isServiceCarousel
                  ? `translate(-50%, -50%) translateX(${offset * 220}px) translateZ(-${depth * 95}px) rotateY(${angle}deg) scale(${scale})`
                  : `translateX(-50%) translateY(-50%) translateZ(-${radius}px) rotateY(${clamp(offset * 45, -67.5, 67.5)}deg) translateZ(${radius}px) scale(${1 - depth * 0.06})`,
                opacity: isServiceCarousel
                  ? (distance > 2 ? 0 : 1 - Math.min(distance * 0.22, 0.55))
                  : (index === selectedIndex ? 1 : 0.55),
                filter: `brightness(${isServiceCarousel ? Math.max(0.52, 1 - distance * 0.2) : (index === selectedIndex ? 1 : 0.6)})`,
                zIndex: Math.round(100 - distance * 20),
                visibility: isServiceCarousel && distance > 2 ? 'hidden' : 'visible',
                pointerEvents: isServiceCarousel && distance > 2 ? 'none' : 'auto'
              }}
              aria-label={card.title ? `${card.category}: ${card.title}` : (card.alt || `Moment photo ${index + 1}`)}
              aria-current={index === selectedIndex ? 'true' : undefined}
              onClick={(event) => {
                if (event.detail === 0) goTo(index)
              }}
            >
              {card.src && (
                <img
                  className="coverflow-card-image"
                  src={card.src}
                  alt=""
                  draggable="false"
                />
              )}
              {isServiceCarousel && (
                <>
                  <span className="service-card-gradient" aria-hidden="true" />
                  <span className="service-card-ring" aria-hidden="true" />
                  <span className="service-card-copy">
                    <span className="service-card-category">{card.category}</span>
                    <span className="service-card-title">{card.title}</span>
                  </span>
                  <img
                    className="service-card-logo"
                    src={assetUrl('./assets/logo-weav.jpg')}
                    alt="WEAV Events"
                    draggable="false"
                  />
                </>
              )}
            </button>
          )
        })}
      </div>

      {isServiceCarousel && (
        <div className="service-carousel-controls" aria-label="Carousel controls">
          <button
            type="button"
            className="service-carousel-arrow"
            aria-label="Previous event"
            onClick={previous}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div className="service-carousel-pagination" aria-label="Choose an event">
            {cards.map((card, index) => (
              <button
                key={card.id}
                type="button"
                className={`service-carousel-dot ${index === selectedIndex ? 'is-active' : ''}`}
                aria-label={`Show event ${index + 1}: ${card.title || card.alt}`}
                aria-current={index === selectedIndex ? 'true' : undefined}
                onClick={() => goTo(index)}
              >
                {index === selectedIndex && <span className="service-carousel-progress" key={selectedIndex} />}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="service-carousel-arrow"
            aria-label="Next event"
            onClick={next}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}

      <style>{`
        .coverflow {
          width: 100%;
        }

        .coverflow-stage {
          position: relative;
          width: 100%;
          height: 380px;
          overflow: hidden;
          perspective: 1400px;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          outline: none;
        }

        .coverflow-stage:focus-visible {
          outline: 2px solid #eab965;
          outline-offset: -3px;
          border-radius: 20px;
        }

        .coverflow-card {
          position: absolute;
          top: 50%;
          left: 50%;
          /* Tweak the card width and height at the phone and desktop breakpoints. */
          width: min(72%, 340px);
          height: 340px;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 26px;
          background: #070e20;
          box-shadow: 0 28px 55px rgba(0, 0, 0, 0.48);
          cursor: grab;
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: transform, opacity, filter;
          /* Tweak the snap animation speed here. */
          transition:
            transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
            opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
            filter 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .coverflow-card-image {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 20%;
          pointer-events: none;
        }

        .coverflow-card:focus-visible {
          outline: 2px solid #fff;
          outline-offset: -5px;
        }

        .coverflow-card:active {
          cursor: grabbing;
        }

        .coverflow.is-dragging .coverflow-card {
          cursor: grabbing;
          transition: none;
        }

        @media (min-width: 768px) {
          .coverflow-stage {
            height: 460px;
          }

          .coverflow-card {
            width: min(34%, 380px);
            height: 420px;
          }
        }

        .coverflow--services {
          --service-cyan: #22d3ee;
          width: 100%;
        }

        .coverflow--services .coverflow-stage {
          height: 470px;
          perspective: 1400px;
          overflow: hidden;
        }

        .coverflow--services .coverflow-stage:focus-visible {
          outline-color: var(--service-cyan);
          border-radius: 26px;
        }

        .coverflow-card--services {
          width: min(300px, calc(100vw - 56px));
          height: 400px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 26px;
          background: #050a1f;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
          transition:
            transform 0.8s cubic-bezier(0.2, 0.9, 0.25, 1),
            opacity 0.8s cubic-bezier(0.2, 0.9, 0.25, 1),
            filter 0.8s cubic-bezier(0.2, 0.9, 0.25, 1),
            box-shadow 0.8s cubic-bezier(0.2, 0.9, 0.25, 1);
        }

        .coverflow-card--services.is-active {
          box-shadow:
            0 0 34px rgba(34, 211, 238, 0.26),
            0 25px 65px rgba(0, 0, 0, 0.5);
          translate: 0 0;
          animation: service-card-float 4s ease-in-out infinite;
        }

        @keyframes service-card-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -10px; }
        }

        .coverflow--services.is-dragging .coverflow-card--services {
          transition: none;
        }

        .coverflow--services.is-dragging .coverflow-card--services.is-active {
          animation: none;
          translate: 0 0;
        }

        .coverflow-card--services .coverflow-card-image {
          object-position: center;
        }

        .service-card-gradient {
          position: absolute;
          inset: 30% 0 0;
          z-index: 1;
          background: linear-gradient(180deg, transparent 0%, rgba(3, 8, 24, 0.36) 38%, rgba(3, 8, 24, 0.96) 100%);
          pointer-events: none;
        }

        .service-card-ring {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 2;
          width: 34px;
          height: 34px;
          border: 1px solid rgba(34, 211, 238, 0.75);
          border-radius: 50%;
          box-shadow: 0 0 16px rgba(34, 211, 238, 0.35), inset 0 0 12px rgba(34, 211, 238, 0.12);
          pointer-events: none;
        }

        .service-card-ring::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--service-cyan);
          box-shadow: 0 0 10px var(--service-cyan);
          transform: translate(-50%, -50%);
        }

        .service-card-copy {
          position: absolute;
          right: 22px;
          bottom: 76px;
          left: 22px;
          z-index: 2;
          display: grid;
          gap: 8px;
          text-align: left;
          pointer-events: none;
        }

        .service-card-category {
          color: var(--service-cyan);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          line-height: 1.3;
          text-transform: uppercase;
        }

        .service-card-title {
          color: #fff;
          font-size: clamp(1.05rem, 2vw, 1.28rem);
          font-weight: 700;
          line-height: 1.25;
          text-wrap: balance;
        }

        .service-card-logo {
          position: absolute;
          right: 18px;
          bottom: 16px;
          z-index: 2;
          width: 104px;
          height: 42px;
          padding: 3px 6px;
          border-radius: 7px;
          background: rgba(255, 255, 255, 0.94);
          object-fit: contain;
          pointer-events: none;
        }

        .coverflow--services .coverflow-card--services:focus-visible {
          outline: 2px solid var(--service-cyan);
          outline-offset: -5px;
        }

        .service-carousel-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 12px;
        }

        .service-carousel-arrow {
          display: grid;
          width: 44px;
          height: 44px;
          flex: 0 0 auto;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 50%;
          background: rgba(8, 18, 38, 0.72);
          color: #e7fbff;
          font-size: 1.9rem;
          line-height: 1;
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: border-color 0.25s ease, box-shadow 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }

        .service-carousel-arrow:hover {
          transform: scale(1.06);
          border-color: var(--service-cyan);
          color: var(--service-cyan);
          box-shadow: 0 0 18px rgba(34, 211, 238, 0.25);
        }

        .service-carousel-arrow:focus-visible,
        .service-carousel-dot:focus-visible {
          outline: 2px solid var(--service-cyan);
          outline-offset: 3px;
        }

        .service-carousel-pagination {
          display: flex;
          min-width: 0;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }

        .service-carousel-dot {
          position: relative;
          width: 8px;
          height: 8px;
          flex: 0 0 auto;
          overflow: hidden;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(218, 237, 247, 0.32);
          cursor: pointer;
          transition: width 0.45s cubic-bezier(0.2, 0.9, 0.25, 1), background 0.25s ease;
        }

        .service-carousel-dot.is-active {
          width: 42px;
          background: rgba(34, 211, 238, 0.22);
        }

        .service-carousel-progress {
          position: absolute;
          inset: 0 auto 0 0;
          width: 0;
          border-radius: inherit;
          background: var(--service-cyan);
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.85);
          animation: service-carousel-progress-fill 5s linear forwards;
        }

        @keyframes service-carousel-progress-fill {
          to { width: 100%; }
        }

        .coverflow--services.is-paused .service-carousel-progress {
          animation-play-state: paused;
        }

        .coverflow--services.is-reduced-motion .coverflow-card--services,
        .coverflow--services.is-reduced-motion .service-carousel-dot {
          animation: none !important;
          transition: none !important;
        }

        @media (max-width: 600px) {
          .coverflow--services .coverflow-stage {
            height: 390px;
          }

          .coverflow-card--services {
            height: 340px;
          }

          .service-carousel-controls {
            gap: 10px;
          }

          .service-carousel-pagination {
            gap: 5px;
          }

          .service-carousel-arrow {
            width: 40px;
            height: 40px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .coverflow-card,
          .service-carousel-arrow {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}
