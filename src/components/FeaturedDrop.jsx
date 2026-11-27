import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import {
  FaBaseballBatBall,
  FaBolt,
  FaCheck,
  FaCrown,
  FaEye,
  FaShirt,
  FaShoePrints,
  FaStar,
  FaWhatsapp,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { COLORS, FEATURED_BY_CAT, FEATURED_CATS, SHOP, colorByName } from '../data/products.js'
import { BlobField, ModalShell, Reveal, SectionHeading } from './Shared.jsx'
import ProductArt from './ProductArt.jsx'

const CAT_ICON = { Shirts: FaShirt, Trousers: FaBolt, Shoes: FaShoePrints, Bat: FaBaseballBatBall }

export default function FeaturedDrop() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const leftY = useTransform(scrollYProgress, [0, 1], [90, -70])
  const rightY = useTransform(scrollYProgress, [0, 1], [-60, 80])
  const stageRotate = useTransform(scrollYProgress, [0, 1], [-8, 8])

  const [filter, setFilter] = useState('Shirts')
  const [selectedId, setSelectedId] = useState(FEATURED_BY_CAT.Shirts[0].id)
  const [picked, setPicked] = useState(null) // colour the visitor chose; null = each item's own showcase colour
  const [quick, setQuick] = useState(false)

  // The four small cards always come from the selected category.
  const items = FEATURED_BY_CAT[filter]
  const active = items.find((p) => p.id === selectedId) || items[0]
  const color = picked || colorByName(active.color)
  const colorOf = (p) => picked || colorByName(p.color)
  const { runLoader, showAlert } = useUI()

  const changeFilter = (cat) => {
    if (cat === filter) return
    runLoader('Curating', () => {
      setFilter(cat)
      setSelectedId(FEATURED_BY_CAT[cat][0].id)
    })
  }

  // Small card click: the big stage swaps to that item (animated). No popup.
  const selectItem = (product) => {
    if (product.id === active.id) return
    runLoader('Loading item', () => setSelectedId(product.id), 90)
  }

  const pickColor = (c) => {
    if (c.name === color.name) return
    runLoader('Mixing colour', () => setPicked(c), 90)
  }

  const order = () => {
    showAlert({
      icon: 'whatsapp',
      eyebrow: 'Instant order',
      title: `Order ${active.name}?`,
      text: 'Confirm and we will open WhatsApp with your item, colour and price ready to send.',
      details: [active.name, color.name, `PKR ${active.price.toLocaleString()}`],
      confirmLabel: 'Order on WhatsApp',
      backLabel: 'Keep browsing',
      tone: 'success',
      onConfirm: () => window.open(SHOP.waLink(`Hello MN Sports Wear! I want to order: ${active.name} | Colour: ${color.name} | Price: PKR ${active.price.toLocaleString()}`), '_blank', 'noopener,noreferrer'),
    })
  }

  return (
    <section id="featured" className="section featured" ref={ref}>
      <BlobField variant="blobs-right" />
      <div className="container">
        <SectionHeading
          icon={FaCrown}
          eyebrow="01 / The signature edit"
          title="The Premium"
          accent="Drop"
          text="A closer look at the pieces that define the season. Switch the category, change the colour, feel the finish."
          direction="right"
        />

        <div className="featured-layout">
          <motion.div className="featured-filters" style={{ y: leftY }}>
            <Reveal direction="left">
              <span className="mini-label"><FaBolt /> CATEGORIES</span>
              <div className="filter-stack">
                {FEATURED_CATS.map((cat) => {
                  const Icon = CAT_ICON[cat]
                  return (
                    <button key={cat} className={`filter-pill ${filter === cat ? 'active' : ''}`} onClick={() => changeFilter(cat)}>
                      <Icon /><span>{cat}</span><i />
                    </button>
                  )
                })}
              </div>
            </Reveal>
            <Reveal direction="left" delay={0.15}>
              <div className="drop-note">
                <FaStar /><strong>Curated quality</strong>
                <p>Every stitch is checked before it reaches your kit bag.</p>
              </div>
            </Reveal>
          </motion.div>

          <motion.div className="featured-stage" style={{ rotate: stageRotate }}>
            <Reveal direction="up">
              <div className="stage-frame">
                <div className="stage-corner tl" /><div className="stage-corner tr" />
                <div className="stage-corner bl" /><div className="stage-corner br" />
                <div className="featured-main-img art-stage">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      className="stage-art-wrap"
                      key={active.id}
                      initial={{ opacity: 0, scale: 0.78, rotateY: -28, x: -50 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotateY: 22, x: 40, transition: { duration: 0.14 } }}
                      transition={{ type: 'spring', stiffness: 210, damping: 20 }}
                    >
                      <ProductArt className="stage-art" kind={active.kind} variant={active.variant} color={color.hex} label={`${active.name} in ${color.name}`} />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <span className="stage-tag"><FaCrown /> {active.tag}</span>
                <motion.div className="price-float" animate={{ y: [0, -9, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                  <small>STARTING AT</small><strong>PKR {active.price.toLocaleString()}</strong>
                </motion.div>
              </div>
            </Reveal>
            <Reveal direction="down" delay={0.18}>
              <div className="thumb-row">
                {items.map((p) => (
                  <motion.button
                    key={`${filter}-${p.id}`}
                    className={`thumb-card ${active.id === p.id ? 'active' : ''}`}
                    onClick={() => selectItem(p)}
                    initial={{ opacity: 0, y: 18, rotateX: 18 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                    whileHover={{ y: -6 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={`Show ${p.name}`}
                    aria-pressed={active.id === p.id}
                  >
                    <span className="thumb-art art-stage">
                      <ProductArt kind={p.kind} variant={p.variant} color={colorOf(p).hex} />
                    </span>
                    <span>{p.short}</span>
                  </motion.button>
                ))}
              </div>
            </Reveal>
          </motion.div>

          <motion.div className="featured-info" style={{ y: rightY }}>
            <Reveal direction="right">
              <span className="mini-label"><FaEye /> PRODUCT FOCUS</span>
              <h3 key={active.id} className="swap-in">{active.name}</h3>
              <div className="rating"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /><span>4.9 · 218 reviews</span></div>
              <p className="featured-desc">{active.description}</p>
              <ul className="feature-list">
                {active.features.map((f) => <li key={f}><FaCheck /> {f}</li>)}
              </ul>
              <div className="colour-block">
                <span className="mini-label">SELECT COLOUR · <b>{color.name}</b></span>
                <div className="colour-row">
                  {COLORS.map((c) => (
                    <motion.button
                      key={c.name}
                      aria-label={c.name}
                      title={c.name}
                      className={`colour-dot ${color.name === c.name ? 'active' : ''}`}
                      style={{ '--dot': c.hex }}
                      onClick={() => pickColor(c)}
                      whileHover={{ scale: 1.25, y: -4 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {color.name === c.name && <FaCheck />}
                    </motion.button>
                  ))}
                </div>
              </div>
              <div className="featured-cta-row">
                <button className="btn btn-primary" onClick={order}><FaWhatsapp /> Order Now</button>
                <button className="btn btn-ghost" onClick={() => runLoader('Quick view', () => setQuick(true), 90)}><FaEye /> Quick View</button>
              </div>
              <div className="items-count"><span>{items.length}</span> items in {filter}</div>
            </Reveal>
          </motion.div>
        </div>
      </div>

      <ModalShell
        open={quick}
        onClose={() => setQuick(false)}
        icon={FaEye}
        title={active.name}
        subtitle="Signature drop · premium detail"
        size="md"
      >
        <div className="quick-view">
          <div className="quick-img art-stage">
            <ProductArt kind={active.kind} variant={active.variant} color={color.hex} label={`${active.name} in ${color.name}`} />
          </div>
          <div className="quick-copy">
            <span className="eyebrow">{active.tag} · {active.category}</span>
            <h4>{active.name}</h4>
            <p>{active.description}</p>
            <div className="price-line">PKR {active.price.toLocaleString()}</div>
            <div className="option-block">
              <span className="mini-label">COLOUR · <b>{color.name}</b></span>
              <div className="colour-row">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    aria-label={c.name}
                    title={c.name}
                    className={`colour-dot ${color.name === c.name ? 'active' : ''}`}
                    style={{ '--dot': c.hex }}
                    onClick={() => setPicked(c)}
                  >
                    {color.name === c.name && <FaCheck />}
                  </button>
                ))}
              </div>
            </div>
            <ul className="feature-list">
              {active.features.map((f) => <li key={f}><FaCheck /> {f}</li>)}
            </ul>
            <button className="btn btn-primary full" onClick={() => setQuick(false)}>
              Back to the stage <FaBolt />
            </button>
          </div>
        </div>
      </ModalShell>
    </section>
  )
}
