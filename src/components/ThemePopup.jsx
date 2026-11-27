import { motion } from 'framer-motion'
import { FaCheck, FaPalette, FaRotate, FaWandMagicSparkles } from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { ModalShell, Reveal } from './Shared.jsx'

export default function ThemePopup() {
  const { themeOpen, setThemeOpen, themes, theme, applyTheme, showAlert } = useUI()

  const choose = (id) => {
    const picked = themes.find((t) => t.id === id)
    if (id === theme) {
      setThemeOpen(false)
      return
    }
    showAlert({
      icon: 'palette',
      eyebrow: 'Appearance studio',
      title: `Switch to ${picked.name}?`,
      text: 'Every surface adapts instantly — text, borders, shadows, buttons, popups and 3D scroll accents.',
      details: picked.swatches,
      confirmLabel: 'Apply theme',
      backLabel: 'Keep current',
      tone: 'palette',
      onConfirm: () => applyTheme(id),
    })
  }

  return (
    <ModalShell
      open={themeOpen}
      onClose={() => setThemeOpen(false)}
      icon={FaPalette}
      title="Appearance Studio"
      subtitle="Pick a world. The whole store transforms with it."
      size="wide"
    >
      <div className="theme-intro">
        <FaWandMagicSparkles />
        <p>Four handcrafted palettes. One click restyles every card, border, button, alert and floating 3D layer.</p>
      </div>

      <div className="theme-grid">
        {themes.map((t, i) => (
          <Reveal key={t.id} direction={i % 2 ? 'right' : 'left'} delay={i * 0.06}>
            <motion.button
              className={`theme-card theme-preview-${t.id} ${theme === t.id ? 'selected' : ''}`}
              onClick={() => choose(t.id)}
              whileHover={{ y: -10, rotateX: 6, rotateY: -5, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <span className="theme-card-top">
                <span className="theme-mini-window">
                  <i /><i /><i />
                  <span className="theme-mini-card" />
                </span>
                {theme === t.id && <span className="selected-badge"><FaCheck /> Active</span>}
              </span>
              <span className="theme-card-body">
                <strong>{t.name}</strong>
                <small>{t.caption}</small>
                <span className="theme-swatches">
                  {t.swatches.map((c) => <i key={c} style={{ background: c }} />)}
                </span>
              </span>
            </motion.button>
          </Reveal>
        ))}
      </div>

      <div className="theme-foot">
        <span><FaRotate /> Saved automatically to this device.</span>
        <button className="btn btn-ghost" onClick={() => setThemeOpen(false)}>Close studio</button>
      </div>
    </ModalShell>
  )
}
