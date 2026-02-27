'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FaAward, FaHeartbeat, FaTooth, FaUserMd } from 'react-icons/fa'
import styles from './About.module.css'

type IconType = 'usermd' | 'tooth' | 'award' | 'heart' | 'emoji'
type Counter = { label: string; value: string; iconType: IconType; icon?: string }
type TeamMember = { name: string; role: string; initials: string; photoUrl?: string }

const DEFAULT_COUNTERS: Counter[] = [
    { iconType: 'usermd', value: '14,000+', label: 'Patients Served' },
    { iconType: 'tooth', value: '98%', label: 'Success Rate' },
    { iconType: 'award', value: '5+', label: 'Years Experience' },
    { iconType: 'heart', value: '4.8/5', label: 'Average Rating' },
]

const DEFAULT_TEAM: TeamMember[] = [
    { name: 'Dr. Mukund Sonawane', role: 'Chief Dentist & Dental Surgeon', initials: 'MS' }
]

function CounterIcon({ type, emoji }: { type: IconType; emoji?: string }) {
    if (type === 'emoji' && emoji) return <span style={{ fontSize: '1.1em' }}>{emoji}</span>
    if (type === 'usermd') return <FaUserMd />
    if (type === 'tooth') return <FaTooth />
    if (type === 'award') return <FaAward />
    return <FaHeartbeat />
}

async function fetchAdminAbout(): Promise<{ counters?: Counter[]; team?: TeamMember[] } | null> {
    try {
        const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'
        const [statsRes, doctorsRes] = await Promise.all([
            fetch(`${BACKEND}/api/stats`, { cache: 'no-store' }),
            fetch(`${BACKEND}/api/doctors`, { cache: 'no-store' })
        ])
        const result: { counters?: Counter[]; team?: TeamMember[] } = {}
        if (statsRes.ok) {
            const stats = await statsRes.json()
            if (stats?.length) {
                result.counters = stats
                    .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
                    .map((s: { icon: string; value: string; label: string }) => ({
                        iconType: 'emoji' as IconType, icon: s.icon, value: s.value, label: s.label
                    }))
            }
        }
        if (doctorsRes.ok) {
            const doctors = await doctorsRes.json()
            if (doctors?.length) {
                result.team = doctors
                    .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
                    .map((d: { name: string; role: string; initials: string; photoUrl?: string }) => ({
                        name: d.name, role: d.role, initials: d.initials, photoUrl: d.photoUrl
                    }))
            }
        }
        return (result.counters || result.team) ? result : null
    } catch {
        return null
    }
}

export default function About() {
    const [counters, setCounters] = useState<Counter[]>(DEFAULT_COUNTERS)
    const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM)

    useEffect(() => {
        fetchAdminAbout().then(data => {
            if (!data) return
            if (data.counters?.length) setCounters(data.counters)
            if (data.team?.length) setTeam(data.team)
        })
    }, [])

    return (
        <section id="about" className={`${styles.about} section bg-alt`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Left */}
                    <motion.div className={styles.left}
                        initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.7 }}>
                        <span className="section-label"><FaTooth /> About Us</span>
                        <h2 className="section-title">Gentle Dental Care in Shevgaon</h2>
                        <p className={styles.para}>
                            At Nath Dental Care, we believe everyone deserves a confident, healthy smile.
                            Our clinic combines advanced technology with a warm, patient-centered approach
                            to deliver exceptional dental care.
                        </p>
                        <p className={styles.para}>
                            Our experienced team of specialists stays at the forefront of modern dentistry —
                            from routine checkups to complex cosmetic transformations, we are here for every step
                            of your smile journey.
                        </p>

                        <div className={styles.counters}>
                            {counters.map((c) => (
                                <motion.div key={c.label} className={styles.counter}
                                    whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }}>
                                    <span className={styles.counterIcon}>
                                        <CounterIcon type={c.iconType} emoji={c.icon} />
                                    </span>
                                    <span className={styles.counterValue}>{c.value}</span>
                                    <span className={styles.counterLabel}>{c.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right — Team */}
                    <motion.div className={styles.right}
                        initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
                        <div className={styles.teamHeading}>Meet Our Expert Team</div>
                        <div className={styles.team}>
                            {team.map((member, i) => (
                                <motion.div key={member.name} className={styles.memberCard}
                                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }}
                                    whileHover={{ y: -4, boxShadow: '0 20px 50px rgba(0,119,182,0.18)' }}>
                                    <div className={styles.avatar}>
                                        {member.photoUrl ? (
                                            member.photoUrl.startsWith('data:') ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={member.photoUrl} alt={member.name}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                            ) : (
                                                <Image src={member.photoUrl} alt={member.name} fill
                                                    style={{ objectFit: 'cover', borderRadius: '50%' }} />
                                            )
                                        ) : member.initials}
                                    </div>
                                    <div>
                                        <div className={styles.memberName}>{member.name}</div>
                                        <div className={styles.memberRole}>{member.role}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className={styles.missionCard}>
                            <FaHeartbeat className={styles.missionIcon} />
                            <div>
                                <div className={styles.missionTitle}>Our Mission</div>
                                <div className={styles.missionText}>
                                    To create lasting smiles through compassionate, high-quality dental care
                                    that transforms lives and builds lifelong confidence.
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
