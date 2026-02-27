'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaBone, FaMedkit, FaPaintBrush, FaSmile, FaStethoscope, FaTooth } from 'react-icons/fa'
import styles from './Services.module.css'

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

type ServiceIconType = 'tooth' | 'smile' | 'bone' | 'stethoscope' | 'medkit' | 'paint'

type Service = {
    id?: string
    iconType?: ServiceIconType
    title: string
    desc: string
    color?: string
}

/** Icon cycle for backend services that don't have iconType */
const ICON_CYCLE: ServiceIconType[] = ['tooth', 'smile', 'bone', 'stethoscope', 'medkit', 'paint']
const COLOR_CYCLE = ['#0077B6', '#00B4D8', '#023E8A', '#0077B6', '#00B4D8', '#023E8A']

const DEFAULT_SERVICES: Service[] = [
    { id: 'd1', iconType: 'tooth', title: 'Teeth Cleaning', desc: 'Professional scaling and polishing to remove plaque, tartar, and surface stains for a healthy, fresh mouth.', color: '#0077B6' },
    { id: 'd2', iconType: 'smile', title: 'Teeth Whitening', desc: 'Advanced whitening treatments to brighten your smile by up to 8 shades in a single visit.', color: '#00B4D8' },
    { id: 'd3', iconType: 'bone', title: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement using titanium implants for a lifetime of confident smiles.', color: '#023E8A' },
    { id: 'd4', iconType: 'stethoscope', title: 'Orthodontics & Braces', desc: 'Align your teeth beautifully with traditional braces or modern clear aligners tailored to your lifestyle.', color: '#0077B6' },
    { id: 'd5', iconType: 'medkit', title: 'Root Canal Therapy', desc: 'Pain-free root canal treatments using modern techniques to save your natural tooth and relieve discomfort.', color: '#00B4D8' },
    { id: 'd6', iconType: 'paint', title: 'Cosmetic Dentistry', desc: 'Transform your smile with veneers, bonding, and smile makeovers designed to boost your confidence.', color: '#023E8A' },
]

function ServiceIcon({ type }: { type: ServiceIconType }) {
    if (type === 'tooth') return <FaTooth />
    if (type === 'smile') return <FaSmile />
    if (type === 'bone') return <FaBone />
    if (type === 'stethoscope') return <FaStethoscope />
    if (type === 'medkit') return <FaMedkit />
    return <FaPaintBrush />
}

export default function Services() {
    const [services, setServices] = useState<Service[]>(DEFAULT_SERVICES)

    useEffect(() => {
        fetch(`${BACKEND}/api/services`, { cache: 'no-store' })
            .then(r => r.json())
            .then((data: { id: string; title: string; desc: string }[]) => {
                if (!data?.length) return
                const mapped: Service[] = data.map((s, i) => ({
                    id: s.id,
                    title: s.title,
                    desc: s.desc || '',
                    iconType: ICON_CYCLE[i % ICON_CYCLE.length],
                    color: COLOR_CYCLE[i % COLOR_CYCLE.length],
                }))
                setServices(mapped)
            })
            .catch(() => { /* use defaults */ })
    }, [])

    return (
        <section id="services" className={`${styles.services} section`}>
            <div className="container">
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label"><FaTooth /> Our Services</span>
                    <h2 className="section-title">Comprehensive Dental Care</h2>
                    <p className="section-subtitle">
                        From preventive care to stunning smile transformations — we offer a full
                        spectrum of dental treatments under one roof.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {services.map((s, i) => (
                        <motion.div
                            key={s.id ?? s.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -8, boxShadow: '0 24px 60px rgba(0,119,182,0.18)' }}
                        >
                            <div className={styles.iconWrap} style={{ background: s.color ?? '#0077B6' }}>
                                <ServiceIcon type={s.iconType ?? ICON_CYCLE[i % ICON_CYCLE.length]} />
                            </div>
                            <h3 className={styles.cardTitle}>{s.title}</h3>
                            <p className={styles.cardDesc}>{s.desc}</p>
                            <button className={styles.learnMore}>Learn More →</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
