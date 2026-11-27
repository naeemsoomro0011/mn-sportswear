import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaArrowRight, FaBolt, FaCheck, FaChevronLeft, FaChevronRight, FaEye, FaStar, FaWhatsapp } from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { SHOP, SPOTLIGHT, colorByName } from '../data/products.js'
import { BlobField, Reveal, SectionHeading, useMediaQuery } from './Shared.jsx'
import ProductArt from './ProductArt.jsx'

const N = SPOTLIGHT.length
const HALF = Math.floor(N / 2)

export default function Spotlight3D() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [110, -110])
  const stageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 10])
  const compact = useMediaQuery('(max-width: 1000px)')
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(null)
  const dragged = useRef(false)
  const { runLoader, showAlert, scrollTo, rememberView } = useUI()
  const item = SPOTLIGHT[active]

  const focus = (i) => {
    if (i === active) return
    runLoader('Bringing forward', () => {
      setActive(i)
      rememberView(SPOTLIGHT[i].id)
    }, 90)
  }
  const step = (dir) => focus((active + dir + N) % N)

  const enquire = () => {
    showAlert({
      icon: 'whatsapp',
      eyebrow: 'Spotlight pick',
      title: `Ask about ${item.name}?`,
      text: 'Get live availability, available colours and your size in one quick message.',
      details: [item.category, `PKR ${item.price.toLocaleString()}`, item.tag],
      confirmLabel: 'Message us',
      backLabel: 'Not now',
      tone: 'success',
      onConfirm: () => window.open(SHOP.waLink(`Hello MN Sports Wear! Tell me more about ${item.name} (${item.category}).`), '_blank', 'noopener,noreferrer'),
    })
  }

  const art = (p, cls = '') => (
    <ProductArt className={cls} kind={p.kind} variant={p.variant} color={colorByName(p.color).hex} label={p.name} />
  )

  return (
    <section id="orbit" className="section spotlight" ref={ref}>
      <BlobField variant="blobs-left" />
      <div className="container">
        <SectionHeading
          icon={FaBolt}
          eyebrow="02 / Interactive orbit"
          title="Gear In"
          accent="Orbit"
          text={compact
            ? 'Swipe through the gear. The piece in front shows its name and price below.'
            : 'Hover any piece of gear and it floats forward in 3D. Click it to bring it into focus.'}
        />

        {!compact ? (
          <motion.div className="orbit-stage" style={{ y: stageY, rotate: stageRotate }}>
            <div className="orbit-floor" aria-hidden="true" />
            <div className="orbit-track">
              {SPOTLIGHT.map((p, i) => {
                const offset = i - active
                const isActive = i === active
                const isHover = hovered === i && !isActive
                const lift = Math.abs(offset) * 34
                return (
                  <motion.button
                    key={p.id}
                    className={`orbit-card ${isActive ? 'active' : ''} ${isHover ? 'is-hover' : ''}`}
                    style={{ zIndex: isHover ? 30 : isActive ? 20 : 10 - Math.abs(offset) }}
                    onClick={() => focus(i)}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                    animate={{
                      x: offset * 46,
                      y: isHover ? lift - 52 : lift,
                      scale: isActive ? 1.14 : isHover ? 1.16 : 0.74,
                      rotateY: isHover ? 0 : offset * -22,
                      rotateX: isHover ? 0 : Math.abs(offset) * 6,
                      z: isHover ? 190 : isActive ? 120 : -80,
                      opacity: isActive || isHover ? 1 : 0.55,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    aria-label={`${p.name}, PKR ${p.price.toLocaleString()}`}
                  >
                    <span className="orbit-card-img art-stage">{art(p)}</span>
                    <span className="orbit-card-label">{p.name}</span>
                    {isActive && <span className="orbit-active-dot"><FaStar /></span>}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        ) : (
          <div className="orbit-carousel" aria-roledescription="carousel" aria-label="Gear carousel">
            <div className="carousel-floor" aria-hidden="true" />
            <motion.div
              className="carousel-track"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.3}
              dragMomentum={false}
              onDragStart={() => { dragged.current = true }}
              onDragEnd={(_, info) => {
                const power = info.offset.x + info.velocity.x * 0.18
                if (power < -50) step(1)
                else if (power > 50) step(-1)
                window.setTimeout(() => { dragged.current = false }, 60)
              }}
            >
              {SPOTLIGHT.map((p, i) => {
                let off = (i - active + N) % N
                if (off > HALF) off -= N
                const abs = Math.abs(off)
                const isActive = off === 0
                return (
                  <motion.button
                    key={p.id}
                    className={`carousel-card ${isActive ? 'active' : ''}`}
                    style={{ zIndex: 10 - abs }}
                    onClick={() => { if (!dragged.current) focus(i) }}
                    animate={{
                      x: `${off * 62}%`,
                      scale: isActive ? 1 : 0.78 - (abs - 1) * 0.08,
                      rotateY: off * -32,
                      z: -abs * 110,
                      opacity: abs > 1 ? 0.0 : isActive ? 1 : 0.62,
                    }}
                    transition={{ type: 'spring', stiffness: 230, damping: 26 }}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`${p.name}, PKR ${p.price.toLocaleString()}`}
                    aria-hidden={abs > 1}
                  >
                    <span className="carousel-card-img art-stage">{art(p)}</span>
                    <span className="orbit-card-label">{p.name}</span>
                    {isActive && <span className="orbit-active-dot"><FaStar /></span>}
                  </motion.button>
                )
              })}
            </motion.div>
            <div className="carousel-controls">
              <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous item"><FaChevronLeft /></button>
              <div className="carousel-dots" role="tablist" aria-label="Choose an item">
                {SPOTLIGHT.map((p, i) => (
                  <button
                    key={p.id}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={p.name}
                    className={i === active ? 'on' : ''}
                    onClick={() => focus(i)}
                  />
                ))}
              </div>
              <button className="icon-btn" onClick={() => step(1)} aria-label="Next item"><FaChevronRight /></button>
            </div>
          </div>
        )}

        <Reveal direction="up" delay={0.1}>
          <div className="spotlight-detail">
            <motion.div
              key={item.id}
              className="spotlight-detail-left"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow"><FaEye /> NOW IN FOCUS · {item.tag}</span>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </motion.div>
            <div className="spotlight-detail-right">
              <motion.div
                key={`${item.id}-price`}
                className="spotlight-price"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <small>PREMIUM PRICE</small><strong>PKR {item.price.toLocaleString()}</strong>
              </motion.div>
              <div className="spotlight-actions">
                <button className="btn btn-ghost" onClick={() => scrollTo('collection')}>Full collection <FaArrowRight /></button>
                <button className="btn btn-primary" onClick={enquire}><FaWhatsapp /> Enquire now</button>
              </div>
              <span className="spotlight-check"><FaCheck /> Authentic product · Nationwide delivery</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
