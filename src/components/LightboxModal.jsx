import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LUXE_EASE } from './MotionPrimitives.jsx'

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && items && items[activeIndex]
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, activeIndex, items, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title || current.alt || 'Gallery Preview'}
        >
          <motion.div
            className="lightbox-panel"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: LUXE_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-topbar">
              <div className="lightbox-meta">
                {current.tag && <span className="mono-badge">{current.tag}</span>}
                <span className="lightbox-count">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={onClose}
                aria-label="Close preview"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="lightbox-media">
              <img src={current.src} alt={current.alt || current.title || 'Preview'} />
            </div>

            <div className="lightbox-footer">
              <div>
                {current.title && <h4>{current.title}</h4>}
                {current.subtitle && <p>{current.subtitle}</p>}
              </div>
              {items.length > 1 && (
                <div className="lightbox-controls">
                  <button
                    type="button"
                    className="lightbox-arrow"
                    onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="lightbox-arrow"
                    onClick={() => onNavigate((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
