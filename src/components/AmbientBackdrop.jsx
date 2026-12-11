import { useEffect, useRef, useState } from 'react'
import MoltenMetal from './MoltenMetal.jsx'

/**
 * Post-Hero animated background powered by React Bits <MoltenMetal />.
 * Strictly clipped & faded below the Hero (#top) boundary so the Hero skyline
 * backdrop remains clean, and <MoltenMetal /> ignites right as you scroll past it.
 */
export default function AmbientBackdrop() {
  const stageRef = useRef(null)
  const [hasEnteredPostHero, setHasEnteredPostHero] = useState(false)
  const [heroCoversViewport, setHeroCoversViewport] = useState(true)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const syncHeroMask = () => {
      const height = window.innerHeight || 900
      const hero = document.getElementById('top')
      if (!hero) {
        stage.style.clipPath = 'inset(0px 0px 0px 0px)'
        stage.style.webkitClipPath = 'inset(0px 0px 0px 0px)'
        stage.style.opacity = '1'
        setHasEnteredPostHero(true)
        setHeroCoversViewport(false)
        return
      }

      const rect = hero.getBoundingClientRect()
      const clipTop = Math.max(0, Math.round(rect.bottom))
      const clipValue = `inset(${clipTop}px 0px 0px 0px)`
      stage.style.clipPath = clipValue
      stage.style.webkitClipPath = clipValue

      const visibleHeight = Math.max(0, height - clipTop)
      const revealAlpha = Math.min(1, visibleHeight / Math.max(160, height * 0.24))
      stage.style.opacity = revealAlpha.toFixed(3)

      const covered = clipTop >= height
      setHeroCoversViewport(covered)
      if (!covered) setHasEnteredPostHero(true)
    }

    syncHeroMask()
    window.addEventListener('scroll', syncHeroMask, { passive: true })
    window.addEventListener('resize', syncHeroMask, { passive: true })

    return () => {
      window.removeEventListener('scroll', syncHeroMask)
      window.removeEventListener('resize', syncHeroMask)
    }
  }, [])

  return (
    <div ref={stageRef} className="ambient-stage" aria-hidden="true">
      {hasEnteredPostHero && (
        <MoltenMetal
          colors={['#071436', '#163B8C', '#2563EB', '#C89B4B']}
          coreColor="#E2EEFF"
          backgroundColor="transparent"
          speed={0.32}
          scale={4}
          detail={3}
          glow={1.3}
          thickness={1}
          haze={0.62}
          brightness={0.95}
          opacity={0.54}
          intro
          mouseInteraction
          flareOnClick
          paused={heroCoversViewport}
          dpr={1.75}
        />
      )}
    </div>
  )
}
