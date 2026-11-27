import { useEffect } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useSpring } from 'framer-motion'
import { UIProvider, useUI } from './context/UIContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FeaturedDrop from './components/FeaturedDrop.jsx'
import Spotlight3D from './components/Spotlight3D.jsx'
import Collection from './components/Collection.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ThemePopup from './components/ThemePopup.jsx'

function Shell() {
  const { lenisRef, runLoader } = useUI()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4, wheelMultiplier: 1 })
    lenisRef.current = lenis
    let raf
    const loop = (time) => { lenis.raf(time); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null }
  }, [lenisRef])

  useEffect(() => {
    runLoader('Welcome to MN', () => {}, 260)
  }, [runLoader])

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <FeaturedDrop />
        <Spotlight3D />
        <Collection />
        <Contact />
      </main>
      <Footer />
      <ThemePopup />
    </>
  )
}

export default function App() {
  return (
    <UIProvider>
      <Shell />
    </UIProvider>
  )
}
