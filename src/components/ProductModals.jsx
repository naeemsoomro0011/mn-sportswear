import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaCheck,
  FaEye,
  FaMinus,
  FaPlus,
  FaRuler,
  FaTruck,
  FaWhatsapp,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { COLORS, SHOP } from '../data/products.js'
import { ModalShell } from './Shared.jsx'
import ProductArt from './ProductArt.jsx'

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export function ProductDetailModal({ product, color, setColor, open, onClose, onBuy }) {
  const { runLoader, rememberView } = useUI()
  const [size, setSize] = useState('M')
  const [guide, setGuide] = useState(false)

  useEffect(() => {
    if (product) rememberView(product.id)
  }, [product, rememberView])

  const pickColor = (c) => {
    if (c.name === color.name) return
    runLoader('Applying colour', () => setColor(c))
  }

  return (
    <>
      <ModalShell open={open && !!product} onClose={onClose} icon={FaEye} title={product?.name || 'Product detail'} subtitle="Premium detail view" size="wide">
        {product && (
          <div className="detail-grid">
            <div className="detail-visual">
              <motion.div
                key={product.id}
                className="detail-img-wrap art-stage"
                initial={{ opacity: 0, x: -50, rotateY: -20, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              >
                <ProductArt className="detail-art" kind={product.kind} variant={product.variant} color={color.hex} label={`${product.name} in ${color.name}`} />
              </motion.div>
              <div className="detail-visual-bar">
                <span><FaCheck /> {product.tag}</span>
                <span><FaTruck /> Nationwide delivery</span>
              </div>
            </div>
            <div className="detail-copy">
              <span className="eyebrow">{product.category} · {product.tag}</span>
              <h4>{product.name}</h4>
              <p>{product.description}</p>
              <div className="detail-price">PKR {product.price.toLocaleString()}</div>

              <div className="option-block">
                <span className="mini-label">COLOUR · <b>{color.name}</b></span>
                <div className="colour-row">
                  {COLORS.map((c) => (
                    <motion.button
                      key={c.name}
                      className={`colour-dot ${color.name === c.name ? 'active' : ''}`}
                      style={{ '--dot': c.hex }}
                      title={c.name}
                      onClick={() => pickColor(c)}
                      whileHover={{ scale: 1.22, y: -4 }}
                    >
                      {color.name === c.name && <FaCheck />}
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="option-block">
                <span className="mini-label">SELECT SIZE · <b>{size}</b></span>
                <div className="size-row">
                  {SIZES.map((s) => (
                    <button key={s} className={`size-chip ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>{s}</button>
                  ))}
                  <button className="size-guide-link" onClick={() => setGuide(true)}><FaRuler /> Size guide</button>
                </div>
              </div>

              <ul className="feature-list">
                {product.features.map((f) => <li key={f}><FaCheck /> {f}</li>)}
              </ul>

              <button className="btn btn-primary full" onClick={() => onBuy(product, color, size)}>
                <FaWhatsapp /> Order this item
              </button>
            </div>
          </div>
        )}
      </ModalShell>

      <ModalShell open={guide} onClose={() => setGuide(false)} icon={FaRuler} title="Size Guide" subtitle="Find your perfect fit" size="sm">
        <div className="size-guide">
          <p>Measure around the fullest part of your chest with the tape level. Sizes are in inches.</p>
          <div className="size-table">
            <div className="size-table-head"><span>Size</span><span>Chest</span><span>Length</span></div>
            {[['S', '36–38', '27'], ['M', '39–41', '28'], ['L', '42–44', '29'], ['XL', '45–47', '30'], ['XXL', '48–50', '31']].map((row) => (
              <div key={row[0]} className={size === row[0] ? 'chosen' : ''}><span>{row[0]}</span><span>{row[1]}</span><span>{row[2]}”</span></div>
            ))}
          </div>
          <button className="btn btn-primary full" onClick={() => setGuide(false)}><FaCheck /> Got it</button>
        </div>
      </ModalShell>
    </>
  )
}

export function BuyModal({ order, onClose, open }) {
  const { showAlert } = useUI()
  const [qty, setQty] = useState(0)
  const [help, setHelp] = useState(false)

  useEffect(() => { if (open) setQty(0) }, [open, order?.product?.id])

  const price = order?.product?.price || 0
  const total = price * qty

  const confirm = () => {
    if (qty < 1) return
    onClose()
    showAlert({
      icon: 'whatsapp',
      eyebrow: 'Order summary',
      title: 'Ready to send your order?',
      text: 'We will open WhatsApp with the full order details so you can send it in one tap.',
      details: [
        order.product.name,
        `Colour: ${order.color.name}`,
        `Size: ${order.size}`,
        `Qty: ${qty}`,
        `Total: PKR ${total.toLocaleString()}`,
      ],
      confirmLabel: 'Open WhatsApp',
      backLabel: 'Back',
      tone: 'success',
      onConfirm: () => window.open(SHOP.waLink(
        `Hello MN Sports Wear! I want to order:\nItem: ${order.product.name}\nColour: ${order.color.name}\nSize: ${order.size}\nQuantity: ${qty}\nTotal: PKR ${total.toLocaleString()}`,
      ), '_blank', 'noopener,noreferrer'),
    })
  }

  return (
    <>
      <ModalShell open={open && !!order} onClose={onClose} icon={FaWhatsapp} title="Complete your order" subtitle="Quick, clear and confirm-ready" size="sm">
        {order && (
          <div className="buy-box">
            <div className="buy-product">
              <span className="buy-thumb art-stage"><ProductArt kind={order.product.kind} variant={order.product.variant} color={order.color.hex} /></span>
              <div><strong>{order.product.name}</strong><span>{order.color.name} · Size {order.size}</span></div>
              <b>PKR {price.toLocaleString()}</b>
            </div>

            <div className="qty-block">
              <span className="mini-label">HOW MANY DO YOU NEED?</span>
              <div className="qty-control">
                <button onClick={() => setQty((q) => Math.max(0, q - 1))}><FaMinus /></button>
                <motion.span key={qty} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{qty}</motion.span>
                <button onClick={() => setQty((q) => Math.min(20, q + 1))}><FaPlus /></button>
              </div>
              <div className="qty-presets">
                {[1, 2, 3, 5].map((n) => <button key={n} className={qty === n ? 'active' : ''} onClick={() => setQty(n)}>{n}</button>)}
              </div>
              <button className="qty-help" onClick={() => setHelp(true)}>Not sure? View size help →</button>
            </div>

            <div className="bill">
              <div><span>Unit price</span><b>PKR {price.toLocaleString()}</b></div>
              <div><span>Quantity</span><b>{qty}</b></div>
              <div className="bill-total"><span>Total</span><strong>PKR {total.toLocaleString()}</strong></div>
            </div>

            <div className="buy-actions">
              <button className="btn btn-ghost" onClick={onClose}>Back</button>
              <motion.button
                className="btn btn-primary"
                disabled={qty < 1}
                onClick={confirm}
                animate={qty > 0 ? { y: [0, -3, 0] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FaCheck /> Confirm order
              </motion.button>
            </div>
            {qty < 1 && <p className="buy-hint">Choose a quantity to unlock confirmation.</p>}
          </div>
        )}
      </ModalShell>

      <ModalShell open={help} onClose={() => setHelp(false)} icon={FaRuler} title="Size help" subtitle="A quick fit checker" size="sm">
        <div className="size-guide">
          <p>Pick your usual size. If you are between sizes, go one size up for a relaxed fit.</p>
          <div className="size-table">
            <div className="size-table-head"><span>Size</span><span>Chest</span><span>Fit</span></div>
            {[['S', '36–38', 'Slim'], ['M', '39–41', 'Regular'], ['L', '42–44', 'Regular'], ['XL', '45–47', 'Relaxed'], ['XXL', '48–50', 'Relaxed']].map((r) => (
              <div key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span></div>
            ))}
          </div>
          <button className="btn btn-primary full" onClick={() => setHelp(false)}><FaCheck /> Back to order</button>
        </div>
      </ModalShell>
    </>
  )
}
