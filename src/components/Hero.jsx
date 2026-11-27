import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  FaArrowRight,
  FaCircleCheck,
  FaCrown,
  FaHeadset,
  FaSeedling,
  FaShirt,
  FaStar,
  FaTrophy,
  FaWhatsapp,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { SHOP } from '../data/products.js'
import { BlobField, Reveal, Stat } from './Shared.jsx'

function Sparkles() {
  const canvasRef = useRef(null)
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let dots = []
    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio
      canvas.height = canvas.offsetHeight * devicePixelRatio
      dots = Array.from({ length: 42 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: (Math.random() * 1.8 + 0.6) * devicePixelRatio,
        s: (Math.random() * 0.35 + 0.12) * devicePixelRatio,
        o: Math.random() * 0.6 + 0.2,
      }))
    }
    resize()
    window.addEventListener('resize', resize)
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent-2').trim() || '#D0B9A7'
      dots.forEach((d) => {
        d.y -= d.s
        if (d.y < -4) { d.y = canvas.height + 4; d.x = Math.random() * canvas.width }
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = d.o
        ctx.fill()
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])
  return <canvas ref={canvasRef} className="hero-sparkles" aria-hidden="true" />
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, 130])
  const oText = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const yStage = useTransform(scrollYProgress, [0, 1], [0, -190])
  const rotateStage = useTransform(scrollYProgress, [0, 1], [0, 18])
  const scaleStage = useTransform(scrollYProgress, [0, 1], [1, 0.82])
  const { scrollTo, showAlert } = useUI()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientY - r.top) / r.height - 0.5) * -18,
      y: ((e.clientX - r.left) / r.width - 0.5) * 22,
    })
  }

  const chat = () => {
    showAlert({
      icon: 'whatsapp',
      eyebrow: 'Direct line',
      title: 'Start a chat with MN Sports Wear?',
      text: 'Our team will reply with sizes, colours and live availability.',
      details: [SHOP.phoneDisplay, 'Islamabad · Pakistan'],
      confirmLabel: 'Open WhatsApp',
      backLabel: 'Maybe later',
      tone: 'success',
      onConfirm: () => window.open(SHOP.waLink('Hello MN Sports Wear! I would like to know more about your premium collection.'), '_blank', 'noopener,noreferrer'),
    })
  }

  return (
    <section id="home" className="hero" ref={ref}>
      <BlobField />
      <Sparkles />
      <div className="hero-inner container">
        <motion.div className="hero-copy" style={{ y: yText, opacity: oText }}>
          <Reveal direction="left">
            <div className="hero-badge"><FaCrown /> <span>PREMIUM SPORTS DESTINATION</span> <i /></div>
          </Reveal>
          <Reveal direction="left" delay={0.08}>
            <h1>
              Elevate <span className="text-gradient">every</span>
              <br />single <span className="outline-text">game.</span>
            </h1>
          </Reveal>
          <Reveal direction="left" delay={0.16}>
            <p className="hero-lead">
              Engineer your edge with match-ready jerseys, precision footwear and pro-grade gear.
              Built for performance. Styled for the ones who never settle.
            </p>
          </Reveal>
          <Reveal direction="left" delay={0.24}>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => scrollTo('collection')}>
                Explore Collection <FaArrowRight />
              </button>
              <button className="btn btn-glass btn-lg" onClick={chat}>
                <FaWhatsapp /> Chat With Us
              </button>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.32}>
            <div className="hero-stats">
              <Stat icon={FaShirt} value="500+" label="Premium items" />
              <Stat icon={FaStar} value="4.9/5" label="Customer rating" />
              <Stat icon={FaHeadset} value="24/7" label="Support" />
            </div>
          </Reveal>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: yStage, rotate: rotateStage, scale: scaleStage }}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div className="stage-perspective">
            <motion.div
              className="stage-3d"
              animate={{ rotateX: tilt.x, rotateY: tilt.y }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            >
              <div className="stage-halo" />
              <motion.div className="orbit orbit-1" animate={{ rotateZ: 360 }} transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}>
                <i /><i />
              </motion.div>
              <motion.div className="orbit orbit-2" animate={{ rotateZ: -360 }} transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}>
                <i /><i />
              </motion.div>
              <div className="stage-platform">
                <span className="platform-ring ring-outer" />
                <span className="platform-ring ring-inner" />
                <span className="platform-glow" />
                <motion.div
                  className="stage-product"
                  animate={{ y: [0, -16, 0], rotateY: [-8, 8, -8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80" alt="Premium cricket jersey floating in 3D" />
                </motion.div>
              </div>
              <motion.div className="float-chip chip-top" animate={{ y: [0, -12, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
                <FaTrophy /><span><b>Pro Series</b><small>2026 drop</small></span>
              </motion.div>
              <motion.div className="float-chip chip-right" animate={{ y: [0, 14, 0] }} transition={{ duration: 5.2, repeat: Infinity }}>
                <FaCircleCheck /><span><b>Authentic</b><small>Quality assured</small></span>
              </motion.div>
              <motion.div className="float-chip chip-bottom" animate={{ y: [0, -10, 0] }} transition={{ duration: 5.8, repeat: Infinity }}>
                <FaSeedling /><span><b>Eco knit</b><small>Breathable</small></span>
              </motion.div>
            </motion.div>
          </div>
          <div className="hero-visual-caption"><span /> Scroll to explore the collection</div>
        </motion.div>
      </div>
      <div className="hero-fade" aria-hidden="true" />
    </section>
  )
}
