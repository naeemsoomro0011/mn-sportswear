import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaBaseballBatBall,
  FaBasketShopping,
  FaEye,
  FaFutbol,
  FaMagnifyingGlass,
  FaShirt,
  FaShoePrints,
  FaSliders,
  FaStar,
  FaTag,
  FaVolleyball,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { FILTERS, PRODUCTS, colorByName } from '../data/products.js'
import { BlobField, Reveal, SectionHeading } from './Shared.jsx'
import { BuyModal, ProductDetailModal } from './ProductModals.jsx'
import ProductArt from './ProductArt.jsx'

const CAT_ICON = {
  Shirts: FaShirt,
  Trousers: FaVolleyball,
  Shoes: FaShoePrints,
  Bat: FaBaseballBatBall,
  Ball: FaFutbol,
  Accessories: FaTag,
}

const DIRECTIONS = ['left', 'right', 'up', 'down']

export default function Collection() {
  const { runLoader, notify } = useUI()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [visible, setVisible] = useState(6)
  const [detail, setDetail] = useState(null)
  const [detailColor, setDetailColor] = useState(colorByName())
  const [order, setOrder] = useState(null)
  const [buyOpen, setBuyOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const matchesFilter = filter === 'All' || p.category === filter
      const matchesSearch = !q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)
      return matchesFilter && matchesSearch
    })
  }, [search, filter])

  const shown = filtered.slice(0, visible)
  const hasMore = visible < filtered.length

  const openDetail = (p) => {
    runLoader('Opening item', () => {
      setDetailColor(colorByName(p.color))
      setDetail(p)
    })
  }

  const buyNow = (p) => {
    setOrder({ product: p, color: colorByName(p.color), size: 'M' })
    setBuyOpen(true)
  }

  const buyFromDetail = (p, color, size) => {
    setDetail(null)
    setOrder({ product: p, color, size })
    setBuyOpen(true)
  }

  const changeFilter = (f) => {
    runLoader('Filtering gear', () => { setFilter(f); setVisible(6) })
  }

  const loadMore = () => {
    runLoader('Loading gear', () => setVisible((v) => v + 4), 120)
  }

  return (
    <section id="collection" className="section collection">
      <BlobField variant="blobs-center" />
      <div className="container">
        <SectionHeading
          icon={FaBasketShopping}
          eyebrow="03 / The full locker"
          title="The"
          accent="Collection"
          text="Search it, filter it, inspect it, own it. Every piece is premium, cricket-ready and set for your kit bag."
          direction="right"
        />

        <Reveal direction="down">
          <div className="shop-toolbar">
            <label className="search-bar">
              <FaMagnifyingGlass />
              <input
                value={search}
                onChange={(e) => { setSearch(e.target.value); setVisible(6) }}
                placeholder="Search jerseys, shoes, bats, balls..."
                aria-label="Search products"
              />
              {search && <button onClick={() => setSearch('')} aria-label="Clear search">×</button>}
              <span className="search-shortcut">LIVE</span>
            </label>
            <div className="filter-chips">
              <FaSliders className="filter-icon" />
              {FILTERS.map((f) => (
                <button key={f} className={filter === f ? 'active' : ''} onClick={() => changeFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="shop-meta">
          <span><b>{filtered.length}</b> premium items found</span>
          <span><FaStar /> Handpicked for champions</span>
        </div>

        <motion.div className="product-grid" layout>
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => {
              const Icon = CAT_ICON[p.category] || FaTag
              return (
                <motion.article
                  key={p.id}
                  layout
                  className="product-card"
                  initial={{ opacity: 0, x: DIRECTIONS[i % 4] === 'left' ? -90 : DIRECTIONS[i % 4] === 'right' ? 90 : 0, y: DIRECTIONS[i % 4] === 'up' ? 90 : DIRECTIONS[i % 4] === 'down' ? -90 : 0, rotateY: i % 2 ? -14 : 14 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -50 }}
                  transition={{ type: 'spring', stiffness: 190, damping: 22, delay: (i % 4) * 0.05 }}
                  whileHover={{ y: -12, rotateX: 5, rotateY: i % 2 ? -4 : 4 }}
                >
                  <div className="card-media art-stage" onClick={() => openDetail(p)}>
                    <ProductArt className="card-art" kind={p.kind} variant={p.variant} color={colorByName(p.color).hex} label={p.name} />
                    <span className="card-badge">{p.tag}</span>
                    <span className="card-cat"><Icon /> {p.category}</span>
                    <span className="card-hover-hint"><FaEye /> View in detail</span>
                  </div>
                  <div className="card-body">
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="card-bottom">
                      <span className="card-price">PKR {p.price.toLocaleString()}</span>
                      <div className="card-buttons">
                        <button className="icon-btn" onClick={() => openDetail(p)} aria-label={`View ${p.name}`}><FaEye /></button>
                        <button className="btn btn-primary btn-sm" onClick={() => buyNow(p)}>Buy <FaBasketShopping /></button>
                      </div>
                    </div>
                  </div>
                  <span className="card-edge" aria-hidden="true" />
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <Reveal direction="scale">
            <div className="empty-state">
              <FaMagnifyingGlass />
              <h3>No gear found</h3>
              <p>Try a different search term or reset the category filter.</p>
              <button className="btn btn-primary" onClick={() => { setSearch(''); setFilter('All') }}>Reset filters</button>
            </div>
          </Reveal>
        )}

        {hasMore && (
          <Reveal direction="up">
            <div className="load-more-wrap">
              <button className="btn btn-glass btn-lg load-more" onClick={loadMore}>
                Show more premium items <FaSliders />
              </button>
              <span>Showing {shown.length} of {filtered.length}</span>
            </div>
          </Reveal>
        )}
      </div>

      <ProductDetailModal
        product={detail}
        color={detailColor}
        setColor={setDetailColor}
        open={!!detail}
        onClose={() => setDetail(null)}
        onBuy={buyFromDetail}
      />
      <BuyModal order={order} open={buyOpen} onClose={() => setBuyOpen(false)} />
    </section>
  )
}
