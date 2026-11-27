import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaAddressCard,
  FaArrowRight,
  FaBasketShopping,
  FaBolt,
  FaDumbbell,
  FaHouse,
  FaPalette,
  FaStar,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: FaHouse },
  { id: 'featured', label: 'Featured', icon: FaStar },
  { id: 'orbit', label: 'Orbit', icon: FaBolt },
  { id: 'collection', label: 'Shop', icon: FaBasketShopping },
  { id: 'contact', label: 'Contact', icon: FaAddressCard },
]

export default function Navbar() {
  const { scrollTo, openThemePanel, theme, themes } = useUI()
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const current = themes.find((t) => t.id === theme)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.3, 0.6] },
    )
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -110, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="MN Sports Wear home">
            <span className="brand-mark"><FaDumbbell /></span>
            <span className="brand-copy">
              <strong>MN <em>SPORTS</em></strong>
              <small>WEAR · PREMIUM GEAR</small>
            </span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`nav-link ${active === id ? 'active' : ''}`}
                onClick={() => scrollTo(id)}
              >
                <Icon />
                <span>{label}</span>
                {active === id && <motion.i layoutId="nav-pill" className="nav-pill" />}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={openThemePanel} aria-label="Open appearance studio">
              <span className="theme-toggle-icon"><FaPalette /></span>
              <span className="theme-dots">
                {current?.swatches.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}
              </span>
            </button>
            <button className="btn btn-primary nav-shop" onClick={() => scrollTo('collection')}>
              Shop Now <FaArrowRight />
            </button>
          </div>
        </div>
      </motion.header>

      <nav className="mobile-tabs" aria-label="Mobile navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button key={id} className={active === id ? 'active' : ''} onClick={() => scrollTo(id)} aria-label={label}>
            <Icon />
            <span>{label}</span>
          </button>
        ))}
        <button onClick={openThemePanel} aria-label="Appearance">
          <FaPalette />
          <span>Look</span>
        </button>
      </nav>
    </>
  )
}
