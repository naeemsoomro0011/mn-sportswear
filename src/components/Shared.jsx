import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'
import { useScrollLock } from '../context/UIContext.jsx'

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

const AWAY = {
  left: { x: -110, opacity: 0, rotateY: -16 },
  right: { x: 110, opacity: 0, rotateY: 16 },
  up: { y: 90, opacity: 0, rotateX: 14 },
  down: { y: -90, opacity: 0, rotateX: -14 },
  scale: { scale: 0.78, opacity: 0 },
}

export function Reveal({ children, direction = 'up', delay = 0, className = '', duration = 0.75, once = true, ...rest }) {
  return (
    <motion.div
      className={className}
      initial={AWAY[direction] || AWAY.up}
      whileInView={{ x: 0, y: 0, opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
      viewport={{ once, amount: 0.18 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({ icon: Icon, eyebrow, title, accent, text, direction = 'left' }) {
  return (
    <div className="section-heading">
      <Reveal direction={direction}>
        <div className="heading-icon"><Icon /></div>
      </Reveal>
      <Reveal direction={direction === 'left' ? 'right' : 'left'} delay={0.08}>
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2>{title} <span className="text-gradient">{accent}</span></h2>
          {text && <p className="section-sub">{text}</p>}
        </div>
      </Reveal>
    </div>
  )
}

export function BlobField({ variant = '' }) {
  return (
    <div className={`blob-field ${variant}`} aria-hidden="true">
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <span className="blob-grid" />
    </div>
  )
}

export function ModalShell({ open, onClose, children, icon: Icon, title, subtitle, size = 'md' }) {
  useScrollLock(open)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose?.() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}
        >
          <motion.div
            className={`modal-card modal-${size}`}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Popup'}
            data-lenis-prevent
            initial={{ opacity: 0, y: 120, rotateX: -22, rotateY: 18, scale: 0.82 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, y: 80, rotateX: 16, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 230, damping: 24 }}
          >
            <div className="modal-shine" aria-hidden="true" />
            <div className="modal-top">
              <div className="modal-title-wrap">
                {Icon && <div className="modal-icon"><Icon /></div>}
                <div>
                  {title && <h3>{title}</h3>}
                  {subtitle && <span>{subtitle}</span>}
                </div>
              </div>
              <button className="icon-btn modal-close" onClick={onClose} aria-label="Close popup"><FaXmark /></button>
            </div>
            <div className="modal-body" data-lenis-prevent tabIndex={-1}>{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Stat({ icon: Icon, value, label }) {
  return (
    <Reveal direction="up" className="stat">
      <div className="stat-icon"><Icon /></div>
      <div><strong>{value}</strong><span>{label}</span></div>
    </Reveal>
  )
}
