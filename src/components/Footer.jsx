import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaArrowRight,
  FaArrowUp,
  FaDumbbell,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaPhone,
  FaXTwitter,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { SHOP } from '../data/products.js'
import { NAV_ITEMS } from './Navbar.jsx'
import { Reveal } from './Shared.jsx'

export default function Footer() {
  const { scrollTo, notify, openThemePanel } = useUI()
  const [email, setEmail] = useState('')

  const subscribe = (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      notify({ icon: 'info', title: 'Check your email', text: 'Please enter a valid email address.', confirmLabel: 'Okay' })
      return
    }
    setEmail('')
    notify({
      icon: 'check',
      eyebrow: 'Newsletter',
      title: 'You are on the list',
      text: 'New drops and member-only offers will land in your inbox.',
      details: [email || 'your inbox'],
      confirmLabel: 'Awesome',
    })
  }

  return (
    <footer className="footer">
      <div className="footer-orbits" aria-hidden="true"><i /><i /><i /></div>
      <div className="container footer-inner">
        <div className="footer-top">
          <Reveal direction="left">
            <div className="footer-brand">
              <span className="brand-mark"><FaDumbbell /></span>
              <div>
                <h2>MN <span>SPORTS WEAR</span></h2>
                <p>Premium gear for the relentlessly ambitious. Play harder. Look sharper. Stay ahead.</p>
                <div className="footer-socials">
                  <motion.a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" whileHover={{ y: -5, rotateY: 30 }}><FaInstagram /></motion.a>
                  <motion.a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" whileHover={{ y: -5, rotateY: 30 }}><FaFacebookF /></motion.a>
                  <motion.a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" whileHover={{ y: -5, rotateY: 30 }}><FaXTwitter /></motion.a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="footer-col">
              <h4>Explore</h4>
              {NAV_ITEMS.map((n) => <button key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</button>)}
              <button onClick={openThemePanel}>Appearance studio</button>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="footer-col">
              <h4>Contact</h4>
              <a href="tel:03159833357"><FaPhone /> {SHOP.phoneDisplay}</a>
              <a href={`mailto:${SHOP.email}`}><FaEnvelope /> Email us</a>
              <a href={SHOP.maps} target="_blank" rel="noreferrer"><FaLocationDot /> Islamabad</a>
            </div>
          </Reveal>

          <Reveal direction="down">
            <div className="footer-news">
              <h4>New drops, first.</h4>
              <p>Join the inner circle and get first access to premium releases.</p>
              <form onSubmit={subscribe}>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" aria-label="Email address" />
                <button type="submit" aria-label="Subscribe"><FaArrowRight /></button>
              </form>
            </div>
          </Reveal>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MN Sports Wear. Crafted for champions.</span>
          <div className="footer-badges"><span>Premium Quality</span><span>Fast Delivery</span><span>Secure Ordering</span></div>
          <button className="back-top" onClick={() => scrollTo('home')}><FaArrowUp /> Back to top</button>
        </div>
      </div>
    </footer>
  )
}
