'use client'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa'
import { useState } from 'react'
import styles from './Contact.module.css'

type InfoIconType = 'map' | 'phone' | 'email' | 'clock'

type InfoItem = {
  iconType: InfoIconType
  label: string
  value: string
}

const infoItems: InfoItem[] = [
  { iconType: 'map', label: 'Address', value: 'Paithan Road, Shevgaon, Maharashtra' },
  { iconType: 'phone', label: 'Phone', value: '+91 70662 44645' },
  { iconType: 'email', label: 'Email', value: 'sonawanehardik080@gmail.com' },
  { iconType: 'clock', label: 'Hours', value: 'Mon–Sat: 10AM–8PM  |  Sun: By Appointment' },
]

function InfoIcon({ type }: { type: InfoIconType }) {
  if (type === 'map') return <FaMapMarkerAlt />
  if (type === 'phone') return <FaPhone />
  if (type === 'email') return <FaEnvelope />
  return <FaClock />
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
  }

  return (
    <section id="contact" className={`${styles.contact} section`}>
      <div className="container">
        <motion.div className={styles.header} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="section-label"><FaEnvelope /> Contact</span>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>Have a question or want to know more? Reach out and our friendly team will get back to you within 24 hours.</p>
        </motion.div>

        <div className={styles.grid}>
          <motion.div className={styles.infoCards} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {infoItems.map((item) => (
              <div key={item.label} className={styles.infoCard}>
                <div className={styles.infoIcon}><InfoIcon type={item.iconType} /></div>
                <div>
                  <div className={styles.infoLabel}>{item.label}</div>
                  <div className={styles.infoValue}>{item.value}</div>
                </div>
              </div>
            ))}

            <div className={styles.mapPlaceholder}>
              <FaMapMarkerAlt className={styles.mapIcon} />
              <span>Nath Dental Care</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>Paithan Road, Shevgaon, Maharashtra</span>
            </div>
          </motion.div>

          <motion.div className={styles.formWrap} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            {sent ? (
              <div className={styles.sent}>
                <FaPaperPlane className={styles.sentIcon} />
                <h3>Message Sent!</h3>
                <p>We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.row}>
                  <input placeholder="Your Name" required />
                  <input type="email" placeholder="Email Address" required />
                </div>
                <input placeholder="Subject" required />
                <textarea placeholder="Your message..." rows={5} required />
                <button type="submit" className={styles.submitBtn}><FaPaperPlane /> Send Message</button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
