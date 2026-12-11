import { useCallback, useEffect, useRef, useState } from 'react'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function CoverflowCarousel({
  cards,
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
                transform: `translateX(-50%) translateY(-50%) translateZ(-${radius}px) rotateY(${angle}deg) translateZ(${radius}px) scale(${scale})`,
                opacity: index === selectedIndex ? 1 : 0.55,
                filter: `brightness(${index === selectedIndex ? 1 : 0.6})`,
                zIndex: Math.round(100 - distance * 20)
              }}
              aria-label={card.alt || `Moment photo ${index + 1}`}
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
            </button>
          )
        })}
      </div>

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

        @media (prefers-reduced-motion: reduce) {
          .coverflow-card {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  )
}
