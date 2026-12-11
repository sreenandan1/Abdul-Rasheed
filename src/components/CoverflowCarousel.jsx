import { useCallback, useEffect, useRef, useState } from 'react'

const SAMPLE_CARDS = [
  {
    id: 'team',
    number: '01',
    title: 'Dubai Run',
    text: 'Leading the Ozfero team along Sheikh Zayed Road.',
    gradient: 'linear-gradient(145deg, #163c65 0%, #116c78 52%, #d39546 100%)'
  },
  {
    id: 'podcast',
    number: '02',
    title: 'In Conversation',
    text: 'Sharing ideas on entrepreneurship, technology, and growth.',
    gradient: 'linear-gradient(145deg, #29204b 0%, #754a76 55%, #c88755 100%)'
  },
  {
    id: 'exhibition',
    number: '03',
    title: 'Global Expos',
    text: 'Connecting with partners and pioneers at international exhibitions.',
    gradient: 'linear-gradient(145deg, #102d43 0%, #18727a 55%, #b88d55 100%)'
  },
  {
    id: 'community',
    number: '04',
    title: 'Dubai Fitness Challenge',
    text: 'Building community through sport, movement, and shared ambition.',
    gradient: 'linear-gradient(145deg, #14344b 0%, #317965 52%, #c18b43 100%)'
  }
]

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function CoverflowCarousel({
  cards = SAMPLE_CARDS,
  label = 'Moments and highlights'
}) {
  const stageRef = useRef(null)
  const dragRef = useRef(null)
  const positionRef = useRef(0)
  const [pos, setPos] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const count = cards.length
  const normalizeIndex = useCallback(
    (index) => ((index % count) + count) % count,
    [count]
  )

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

    const interval = window.setInterval(() => {
      const current = Math.round(positionRef.current)
      setPosition(current + 1)
    }, 4200)

    return () => window.clearInterval(interval)
  }, [count, dragging, paused, reducedMotion, setPosition])

  if (!count) return null

  const selectedIndex = normalizeIndex(Math.round(pos))

  const goTo = (index) => setPosition(index)
  const previous = () => goTo(Math.round(positionRef.current) - 1)
  const next = () => goTo(Math.round(positionRef.current) + 1)

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const stage = stageRef.current
    if (!stage) return

    const card = event.target.closest('[data-card-index]')
    stage.setPointerCapture(event.pointerId)
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPos: positionRef.current,
      lastPosition: positionRef.current,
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
      className={`coverflow ${dragging ? 'is-dragging' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={stageRef}
        className="coverflow-stage"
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
          const angle = clamp(offset * 45, -67.5, 67.5)
          const scale = 1 - depth * 0.06

          return (
            <button
              key={card.id}
              type="button"
              data-card-index={index}
              className={`coverflow-card ${index === selectedIndex ? 'is-active' : ''}`}
              style={{
                '--card-gradient': card.gradient,
                transform: `translateX(-50%) translateY(-50%) translateZ(-${radius}px) rotateY(${angle}deg) translateZ(${radius}px) scale(${scale})`,
                opacity: index === selectedIndex ? 1 : 0.55,
                filter: `brightness(${index === selectedIndex ? 1 : 0.6})`,
                zIndex: Math.round(100 - distance * 20)
              }}
              aria-label={`${card.number}. ${card.title}. ${card.text}`}
              aria-current={index === selectedIndex ? 'true' : undefined}
              onClick={(event) => {
                if (event.detail === 0) goTo(index)
              }}
            >
              {card.src && (
                <img
                  className="coverflow-card-image"
                  src={card.src}
                  alt={card.alt || card.title}
                  draggable="false"
                />
              )}
              <span className="coverflow-card-copy">
                <span className="coverflow-number">{card.number}</span>
                <span className="coverflow-title">{card.title}</span>
                <span className="coverflow-text">{card.text}</span>
              </span>
            </button>
          )
        })}
      </div>

      <style>{`
        .coverflow {
          --cf-text: #fbf8f2;
          --cf-muted: rgba(251, 248, 242, 0.82);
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
          display: flex;
          align-items: flex-end;
          /* Tweak the card width and height at the phone and desktop breakpoints. */
          width: min(72%, 340px);
          height: 340px;
          padding: 0;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.24);
          border-radius: 26px;
          background: var(--card-gradient);
          box-shadow: 0 28px 55px rgba(0, 0, 0, 0.48);
          color: var(--cf-text);
          font-family: inherit;
          text-align: left;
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

        .coverflow-card::before {
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            linear-gradient(180deg, transparent 26%, rgba(3, 8, 20, 0.18) 49%, rgba(3, 8, 20, 0.86) 100%),
            radial-gradient(circle at 78% 18%, rgba(255, 255, 255, 0.24), transparent 42%);
          content: '';
        }

        .coverflow-card-image {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          pointer-events: none;
        }

        .coverflow-card:focus-visible {
          outline: 2px solid #fff;
          outline-offset: -5px;
        }

        .coverflow-card:active {
          cursor: grabbing;
        }

        .coverflow-card-copy {
          position: relative;
          z-index: 2;
          display: grid;
          gap: 10px;
          width: 100%;
          padding: 28px;
        }

        .coverflow-number {
          color: rgba(255, 255, 255, 0.78);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
        }

        .coverflow-title {
          color: var(--cf-text);
          font-size: 28px;
          font-weight: 600;
          line-height: 1.08;
        }

        .coverflow-text {
          max-width: 34ch;
          color: var(--cf-muted);
          font-size: 0.95rem;
          line-height: 1.55;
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

        @media (prefers-color-scheme: light) {
          .coverflow {
            --cf-text: #fffdf9;
            --cf-muted: rgba(255, 253, 249, 0.88);
            --cf-control-bg: rgba(255, 255, 255, 0.92);
            --cf-control-border: rgba(62, 76, 96, 0.24);
          }

        }

        @media (prefers-reduced-motion: reduce) {
          .coverflow-card {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}
