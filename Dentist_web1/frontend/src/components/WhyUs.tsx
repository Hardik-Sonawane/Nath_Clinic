'use client'
import { motion } from 'framer-motion'
import { FaClock, FaHeart, FaMicroscope, FaShieldAlt, FaSmile, FaUserMd } from 'react-icons/fa'
import styles from './WhyUs.module.css'

type WhyIconType = 'microscope' | 'usermd' | 'shield' | 'clock' | 'smile' | 'heart'

type Reason = {
    iconType: WhyIconType
    title: string
    desc: string
}

const reasons: Reason[] = [
    { iconType: 'microscope', title: 'Advanced Technology', desc: 'Digital X-rays, 3D scanning, laser dentistry — we use the latest equipment for precision care.' },
    { iconType: 'usermd', title: 'Expert Specialists', desc: 'Our multi-disciplinary team of board-certified dentists brings decades of combined expertise.' },
    { iconType: 'shield', title: 'Safe & Sterilized', desc: 'Hospital-grade sterilization protocols ensure your complete safety at every visit.' },
    { iconType: 'clock', title: 'Flexible Timings', desc: 'Open 7 days a week with early morning and evening slots to fit your busy schedule.' },
    { iconType: 'smile', title: 'Painless Treatments', desc: 'Modern anesthesia and sedation options ensure a comfortable, anxiety-free experience.' },
    { iconType: 'heart', title: 'Patient-First Care', desc: 'From the first call to follow-up, we ensure a warm, personalized experience for every patient.' },
]

function WhyIcon({ type }: { type: WhyIconType }) {
    if (type === 'microscope') return <FaMicroscope />
    if (type === 'usermd') return <FaUserMd />
    if (type === 'shield') return <FaShieldAlt />
    if (type === 'clock') return <FaClock />
    if (type === 'smile') return <FaSmile />
    return <FaHeart />
}

export default function WhyUs() {
    return (
        <section id="whyus" className={`${styles.whyUs} section`}>
            <div className="container">
                <motion.div className={styles.header} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaHeart /> Why Choose Us</span>
                    <h2 className="section-title">The Nath Dental Care Difference</h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>We go beyond dentistry — delivering an experience that keeps Shevgaon smiling with confidence.</p>
                </motion.div>

                <div className={styles.grid}>
                    {reasons.map((r, i) => (
                        <motion.div key={r.title} className={styles.card}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.03 }}
                        >
                            <div className={styles.iconBg}><WhyIcon type={r.iconType} /></div>
                            <h3 className={styles.cardTitle}>{r.title}</h3>
                            <p className={styles.cardDesc}>{r.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
