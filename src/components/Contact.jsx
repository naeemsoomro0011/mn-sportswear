import { motion } from 'framer-motion'
import {
  FaArrowRight,
  FaClock,
  FaDumbbell,
  FaEnvelope,
  FaLocationDot,
  FaMap,
  FaPhone,
  FaStar,
  FaWhatsapp,
} from 'react-icons/fa6'
import { useUI } from '../context/UIContext.jsx'
import { SHOP } from '../data/products.js'
import { BlobField, Reveal, SectionHeading } from './Shared.jsx'

const CHANNELS = [
  {
    id: 'phone',
    icon: FaPhone,
    label: 'Call the store',
    value: SHOP.phoneDisplay,
    hint: 'Talk to our team directly',
    confirm: 'Dial number',
    details: ['Mon – Sat · 10:00 – 20:00', 'Islamabad, Pakistan'],
    action: () => { window.location.href = 'tel:03159833357' },
  },
  {
    id: 'whatsapp',
    icon: FaWhatsapp,
    label: 'WhatsApp chat',
    value: SHOP.whatsapp,
    hint: 'Fastest way to order',
    confirm: 'Open WhatsApp',
    details: ['Instant replies', 'Share your size & colour'],
    action: () => window.open(SHOP.waLink('Hello MN Sports Wear! I would like some information.'), '_blank', 'noopener,noreferrer'),
  },
  {
    id: 'email',
    icon: FaEnvelope,
    label: 'Email us',
    value: SHOP.email,
    hint: 'For bulk & custom orders',
    confirm: 'Compose email',
    details: ['Team MN Sports Wear', 'Reply within 24 hours'],
    action: () => { window.location.href = `mailto:${SHOP.email}` },
  },
]

export default function Contact() {
  const { showAlert, runLoader } = useUI()

  const contact = (ch) => {
    showAlert({
      icon: ch.id === 'whatsapp' ? 'whatsapp' : 'info',
      eyebrow: 'Contact confirmation',
      title: `${ch.confirm}?`,
      text: ch.hint,
      details: [ch.value, ...ch.details],
      confirmLabel: ch.confirm,
      backLabel: 'Back',
      tone: ch.id === 'whatsapp' ? 'success' : 'default',
      onConfirm: () => runLoader('Connecting', () => ch.action(), 110),
    })
  }

  const openMap = () => {
    showAlert({
      icon: 'map',
      eyebrow: 'Find us',
      title: 'Open Islamabad on Google Maps?',
      text: 'Our default location is Islamabad, Pakistan. Confirm to open the live map in a new tab.',
      details: ['Islamabad, Pakistan', 'Pakistan'],
      confirmLabel: 'Open map',
      backLabel: 'Stay here',
      tone: 'default',
      onConfirm: () => window.open(SHOP.maps, '_blank', 'noopener,noreferrer'),
    })
  }

  return (
    <section id="contact" className="section contact">
      <BlobField variant="blobs-right" />
      <div className="container">
        <SectionHeading
          icon={FaDumbbell}
          eyebrow="04 / Reach the team"
          title="Built For"
          accent="Champions"
          text="Questions about fit, stock or bulk orders? We are one tap away. Pick the channel that works for you."
          direction="left"
        />

        <div className="contact-grid">
          <Reveal direction="left">
            <div className="contact-card">
              <div className="contact-brand">
                <motion.span className="contact-logo" whileHover={{ rotateY: 180 }} transition={{ duration: 0.7 }}><FaDumbbell /></motion.span>
                <div>
                  <h3>MN <span>SPORTS WEAR</span></h3>
                  <p>Premium sports apparel and professional gear for athletes who demand more. Quality checked, performance tested, customer loved.</p>
                </div>
              </div>
              <div className="rating-line"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /><span>4.9 average from 218 happy athletes</span></div>

              <div className="contact-channels">
                {CHANNELS.map((ch, i) => {
                  const Icon = ch.icon
                  return (
                    <Reveal key={ch.id} direction="left" delay={i * 0.08}>
                      <motion.button className="contact-row" onClick={() => contact(ch)} whileHover={{ x: 8, rotateY: -4 }}>
                        <span className="contact-row-icon"><Icon /></span>
                        <span className="contact-row-copy"><small>{ch.label}</small><strong>{ch.value}</strong></span>
                        <FaArrowRight className="contact-arrow" />
                      </motion.button>
                    </Reveal>
                  )
                })}
              </div>

              <div className="hours"><FaClock /><span>Store hours: Mon – Sat, 10:00 AM – 8:00 PM</span></div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.12}>
            <div className="location-card">
              <div className="map-visual" aria-hidden="true">
                <span className="map-road r1" /><span className="map-road r2" /><span className="map-road r3" />
                <span className="map-block b1" /><span className="map-block b2" /><span className="map-block b3" />
                <motion.div className="map-pin" animate={{ y: [0, -10, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
                  <FaLocationDot />
                  <span className="map-pulse" />
                </motion.div>
              </div>
              <div className="location-body">
                <span className="eyebrow"><FaMap /> OUR LOCATION</span>
                <h3>Islamabad, Pakistan</h3>
                <p>Visit us or open the live map for directions. Delivery available across Pakistan.</p>
                <div className="location-actions">
                  <button className="btn btn-primary" onClick={openMap}><FaLocationDot /> Open in Maps</button>
                  <button className="btn btn-ghost" onClick={() => contact(CHANNELS[1])}><FaWhatsapp /> Get directions</button>
                </div>
              </div>
              <span className="location-tag">DEFAULT LOCATION</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
