import { useEffect, useState } from 'react'
import MoltenMetal from './MoltenMetal.jsx'

/**
 * Starts the animated background after the opaque hero begins leaving the viewport.
 */
export default function AmbientBackdrop() {
  const [hasEnteredPostHero, setHasEnteredPostHero] = useState(false)
  const [heroCoversViewport, setHeroCoversViewport] = useState(true)

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) {
      setHasEnteredPostHero(true)
      setHeroCoversViewport(false)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      const covered = entry.isIntersecting && entry.intersectionRatio >= 0.999
      setHeroCoversViewport(covered)
      if (!covered) setHasEnteredPostHero(true)
    }, { threshold: [0, 1] })

    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`ambient-stage ${hasEnteredPostHero ? 'is-visible' : ''}`} aria-hidden="true">
      {hasEnteredPostHero && (
        <MoltenMetal
          colors={['#071436', '#163B8C', '#2563EB', '#C89B4B']}
          coreColor="#E2EEFF"
          backgroundColor="transparent"
          speed={0.32}
          scale={4}
          detail={2}
          glow={1.3}
          thickness={1}
          haze={0.62}
          brightness={0.95}
          opacity={0.54}
          intro
          mouseInteraction
          flareOnClick
          paused={heroCoversViewport}
          dpr={1.25}
        />
      )}
    </div>
  )
}
