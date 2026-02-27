'use client'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaPercent, FaRegCalendarCheck, FaTag } from 'react-icons/fa'
import styles from './Promotions.module.css'

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

type PromoIconType = 'percent' | 'tag' | 'calendar'

type Promo = {
    id?: string
    badge: string
    title: string
    desc: string
    iconType?: PromoIconType
}

const ICON_CYCLE: PromoIconType[] = ['percent', 'calendar', 'tag']

const DEFAULT_PROMOS: Promo[] = [
    { id: 'd1', iconType: 'percent', badge: '30% OFF', title: 'First Visit Special', desc: 'New patients get 30% off on their first consultation and cleaning session. Valid for this month only!' },
    { id: 'd2', iconType: 'calendar', badge: 'OFFER', title: 'Family Package', desc: 'Book appointments for 3 or more family members and save up to 25% on total treatment costs.' },
]

function PromoIcon({ type }: { type: PromoIconType }) {
    if (type === 'percent') return <FaPercent />
    if (type === 'tag') return <FaTag />
    return <FaRegCalendarCheck />
}

export default function Promotions() {
    const [promos, setPromos] = useState<Promo[]>(DEFAULT_PROMOS)

    useEffect(() => {
        // Fetch only active offers from backend
        fetch(`${BACKEND}/api/offers`, { cache: 'no-store' })
            .then(r => r.json())
            .then((data: { id: string; badge: string; title: string; desc: string; active: boolean }[]) => {
                const active = data?.filter(o => o.active)
                if (!active?.length) return
                setPromos(active.map((o, i) => ({
                    id: o.id,
                    badge: o.badge,
                    title: o.title,
                    desc: o.desc,
                    iconType: ICON_CYCLE[i % ICON_CYCLE.length],
                })))
            })
            .catch(() => { /* use defaults */ })
    }, [])

    return (
        <section id="promotions" className={`${styles.promos} section`}>
            <div className="container">
                <motion.div className={styles.header} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaTag /> Special Offers</span>
                    <h2 className="section-title">Exclusive Promotions</h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>Save big on premium dental care with our limited-time offers.</p>
                </motion.div>

                <div className={styles.grid}>
                    {promos.map((p, i) => (
                        <motion.div key={p.id ?? p.title} className={styles.card}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                            whileHover={{ y: -6 }}
                        >
                            <div className={styles.cardBadge}>{p.badge}</div>
                            <div className={styles.cardIcon}><PromoIcon type={p.iconType ?? ICON_CYCLE[i % ICON_CYCLE.length]} /></div>
                            <h3 className={styles.cardTitle}>{p.title}</h3>
                            <p className={styles.cardDesc}>{p.desc}</p>
                            <button className={styles.claimBtn}>Claim Offer →</button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
