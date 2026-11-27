import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { motion } from 'framer-motion'
import { FaCheck, FaCircleExclamation, FaLocationDot, FaPalette, FaWhatsapp, FaXmark } from 'react-icons/fa6'

const STORE_KEY = 'MN_SPORTS_WEAR_STORE_V3'
const DEFAULT_THEME = 'noir'
export const THEMES = [
  {
    id: 'earth',
    name: 'Earth Blend',
    caption: 'Warm · Organic · Premium',
    swatches: ['#714329', '#808463', '#89937b', '#D0B9A7', '#B5A192'],
    meta: '#714329',
  },
  {
    id: 'noir',
    name: 'Pitch Black',
    caption: 'Pure · Bold · Ball Red',
    swatches: ['#000000', '#C8102E', '#FF4560', '#FFFFFF', '#27272A'],
    meta: '#000000',
  },
  {
    id: 'light',
    name: 'Studio White',
    caption: 'Clean · Sharp · Corporate',
    swatches: ['#F8FAFC', '#0F172A', '#2563EB', '#0EA5E9', '#E2E8F0'],
    meta: '#F8FAFC',
  },
  {
    id: 'emerald',
    name: 'Emerald Pitch',
    caption: 'Vivid · Fresh · Saffron',
    swatches: ['#06251F', '#34D399', '#FFB82E', '#FF6B57', '#F3FBF6'],
    meta: '#06251F',
  },
]

const UIContext = createContext(null)

/* Locks the page behind popups (Lenis smooth-scroll + native) so the popup itself can scroll. */
let lockCount = 0
export function useScrollLock(active) {
  const ctx = useContext(UIContext)
  const lenisRef = ctx?.lenisRef
  useEffect(() => {
    if (!active) return undefined
    lockCount += 1
    lenisRef?.current?.stop()
    document.documentElement.classList.add('is-locked')
    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) {
        document.documentElement.classList.remove('is-locked')
        lenisRef?.current?.start()
      }
    }
  }, [active, lenisRef])
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return {
      shopName: 'MN Sports Wear',
      theme: THEMES.some((t) => t.id === parsed.theme) ? parsed.theme : DEFAULT_THEME,
      views: Array.isArray(parsed.views) ? parsed.views : [],
    }
  } catch {
    return { shopName: 'MN Sports Wear', theme: DEFAULT_THEME, views: [] }
  }
}

export function UIProvider({ children }) {
  const [store, setStore] = useState(readStore)
  const [themeOpen, setThemeOpen] = useState(false)
  const [loader, setLoader] = useState(null)
  const [alert, setAlert] = useState(null)
  const alertResolver = useRef(null)
  const lenisRef = useRef(null)
  const loaderTimer = useRef(null)

  const theme = store.theme

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEMES.find((t) => t.id === theme)?.meta || '#000000')
    localStorage.setItem(STORE_KEY, JSON.stringify(store))
  }, [store])

  const saveStore = useCallback((patch) => {
    setStore((prev) => ({ ...prev, ...patch }))
  }, [])

  const rememberView = useCallback((id) => {
    setStore((prev) => ({
      ...prev,
      views: [id, ...prev.views.filter((v) => v !== id)].slice(0, 6),
    }))
  }, [])

  const runLoader = useCallback((label = 'Loading', callback, delay = 110) => {
    window.clearTimeout(loaderTimer.current)
    setLoader({ label })
    loaderTimer.current = window.setTimeout(() => {
      callback?.()
      setLoader(null)
    }, delay)
  }, [])

  const showAlert = useCallback((config) => {
    if (alertResolver.current) alertResolver.current(false)
    return new Promise((resolve) => {
      alertResolver.current = resolve
      setAlert({ confirmLabel: 'Confirm', backLabel: 'Back', ...config })
    })
  }, [])

  const closeAlert = useCallback((result) => {
    setAlert(null)
    const resolve = alertResolver.current
    alertResolver.current = null
    resolve?.(result)
  }, [])

  const notify = useCallback(
    (config) =>
      showAlert({
        icon: 'check',
        confirmOnly: true,
        confirmLabel: 'Great',
        ...config,
      }),
    [showAlert],
  )

  const applyTheme = useCallback(
    (id) => {
      runLoader('Applying theme', () => {
        saveStore({ theme: id })
        setThemeOpen(false)
        const picked = THEMES.find((t) => t.id === id)
        notify({
          icon: 'check',
          title: 'Look refreshed',
          text: `${picked?.name || 'New'} theme is now live across the entire store.`,
          details: ['Text', 'Borders', 'Buttons', 'Popups', '3D motion'],
        })
      }, 120)
    },
    [notify, runLoader, saveStore],
  )

  const openThemePanel = useCallback(() => {
    runLoader('Opening studio', () => setThemeOpen(true), 110)
  }, [runLoader])

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -70 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const value = {
    theme,
    themes: THEMES,
    store,
    saveStore,
    rememberView,
    themeOpen,
    setThemeOpen,
    openThemePanel,
    applyTheme,
    loader,
    runLoader,
    alert,
    showAlert,
    closeAlert,
    notify,
    scrollTo,
    lenisRef,
  }

  return (
    <UIContext.Provider value={value}>
      {children}
      {alert && <SweetAlert key="sweet-alert" alert={alert} close={closeAlert} />}
      {loader && <Loader3D key="loader-3d" label={loader.label} />}
    </UIContext.Provider>
  )
}

function Loader3D({ label }) {
  return (
    <motion.div
      className="loader-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.12 }}
    >
      <div className="loader-stage">
        <motion.div
          className="loader-ring ring-a"
          animate={{ rotateZ: 360, rotateX: 70 }}
          transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="loader-ring ring-b"
          animate={{ rotateZ: -360, rotateY: 70 }}
          transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="loader-cube"
          animate={{ rotateX: [0, 180, 360], rotateY: [0, 220, 360], scale: [0.9, 1.08, 0.9] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span />
          <span />
          <span />
        </motion.div>
        <motion.div
          className="loader-core"
          animate={{ scale: [1, 1.5, 1], opacity: [0.9, 0.3, 0.9] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      </div>
      <div className="loader-label">{label}<i>...</i></div>
      <div className="loader-track"><motion.div className="loader-bar" initial={{ width: '4%' }} animate={{ width: '100%' }} transition={{ duration: 0.14 }} /></div>
    </motion.div>
  )
}

function SweetAlert({ alert, close }) {
  const ICONS = {
    check: FaCheck,
    close: FaXmark,
    whatsapp: FaWhatsapp,
    map: FaLocationDot,
    palette: FaPalette,
    info: FaCircleExclamation,
  }
  const Icon = ICONS[alert.icon] || FaCircleExclamation
  useScrollLock(true)
  return (
    <motion.div
      className="alert-layer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onMouseDown={(e) => { if (e.target === e.currentTarget && !alert.confirmOnly) close(false) }}
    >
      <motion.div
        className={`alert-card alert-${alert.tone || 'default'}`}
        data-lenis-prevent
        role="alertdialog"
        aria-modal="true"
        initial={{ opacity: 0, y: 90, rotateX: -28, rotateY: 14, scale: 0.82 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
        exit={{ opacity: 0, y: -60, rotateX: 18, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      >
        <div className="alert-glow" />
        <motion.div
          className="alert-icon"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.08, type: 'spring', stiffness: 300, damping: 15 }}
        >
          <Icon />
        </motion.div>
        {alert.eyebrow && <span className="alert-eyebrow">{alert.eyebrow}</span>}
        <h3>{alert.title}</h3>
        {alert.text && <p>{alert.text}</p>}
        {alert.details?.length > 0 && (
          <div className="alert-details">
            {alert.details.map((d) => <span key={d}>{d}</span>)}
          </div>
        )}
        <div className="alert-actions">
          {!alert.confirmOnly && (
            <button className="btn btn-ghost" onClick={() => close(false)}>
              <FaXmark /> {alert.backLabel}
            </button>
          )}
          <button className="btn btn-primary" onClick={() => { close(true); alert.onConfirm?.() }}>
            <FaCheck /> {alert.confirmLabel}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used inside UIProvider')
  return ctx
}
