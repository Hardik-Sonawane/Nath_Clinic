'use client'
import { motion } from 'framer-motion'
import { FaArrowRight, FaAward, FaRegCalendarCheck, FaStar, FaTooth, FaUsers } from 'react-icons/fa'
import styles from './Hero.module.css'

type StatIconType = 'users' | 'tooth' | 'award' | 'star'

type Stat = {
    iconType: StatIconType
    value: string
    label: string
}

const stats: Stat[] = [
    { iconType: 'users', value: '14K+', label: 'Patients Served' },
    { iconType: 'tooth', value: '98%', label: 'Success Rate' },
    { iconType: 'award', value: '5+', label: 'Years of Experience' },
    { iconType: 'star', value: '4.8/5', label: 'Average Rating' },
]

function StatIcon({ type }: { type: StatIconType }) {
    if (type === 'users') return <FaUsers />
    if (type === 'tooth') return <FaTooth />
    if (type === 'award') return <FaAward />
    return <FaStar />
}

const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
    return (
        <section id="home" className={styles.hero}>
            <div className={styles.blob1} />
            <div className={styles.blob2} />
            <div className={styles.blob3} />

            <div className={styles.container}>
                <div className={styles.content}>
                    <motion.div
                        className={styles.badge}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <FaStar className={styles.badgeStar} />
                        #1 Rated Dental Clinic in the City
                    </motion.div>

                    <motion.h1
                        className={styles.headline}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                    >
                        Your Perfect <span className={styles.highlight}>Smile</span>
                        <br />Starts Here
                    </motion.h1>

                    <motion.p
                        className={styles.subtext}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        Experience world-class dental care with cutting-edge technology
                        and a compassionate team dedicated to your healthy, beautiful smile.
                    </motion.p>

                    <motion.div
                        className={styles.ctas}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.65 }}
                    >
                        <button className={styles.ctaPrimary} onClick={() => handleScroll('#appointment')}>
                            <FaRegCalendarCheck /> Book Appointment <FaArrowRight />
                        </button>
                        <button className={styles.ctaSecondary} onClick={() => handleScroll('#services')}>
                            Explore Services
                        </button>
                    </motion.div>

                    <motion.div
                        className={styles.stats}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        {stats.map((s) => (
                            <div key={s.label} className={styles.stat}>
                                <span className={styles.statIcon}><StatIcon type={s.iconType} /></span>
                                <span className={styles.statValue}>{s.value}</span>
                                <span className={styles.statLabel}>{s.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    className={styles.visual}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                >
                    <motion.div
                        className={styles.circle}
                        animate={{
                            rotateY: [0, 5, -5, 5, 0],
                            rotateX: [0, 3, -3, 3, 0],
                            scale: [1, 1.05, 1, 1.05, 1],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <motion.div
                            className={styles.innerCircle}
                            animate={{
                                y: [0, -8, 0],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <motion.div
                                animate={{
                                    rotate: [0, 10, -10, 10, 0],
                                    scale: [1, 1.1, 1, 1.1, 1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                <FaTooth className={styles.bigTooth} />
                            </motion.div>
                            <motion.span
                                className={styles.circleText}
                                animate={{
                                    opacity: [0.8, 1, 0.8],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            >
                                Nath Dental Care
                            </motion.span>
                        </motion.div>
                        <div className={styles.glow} />
                        <div className={styles.glow2} />
                    </motion.div>
                    <motion.div
                        className={`${styles.floatCard} ${styles.card1}`}
                        animate={{ y: [0, -12, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    >
                        <FaRegCalendarCheck className={styles.cardIcon} />
                        <div>
                            <div className={styles.cardTitle}>Appointment Booked!</div>
                            <div className={styles.cardSub}>Today at 3:00 PM</div>
                        </div>
                    </motion.div>
                    <motion.div
                        className={`${styles.floatCard} ${styles.card2}`}
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                    >
                        <FaStar className={styles.cardIcon} style={{ color: '#FFB703' }} />
                        <div>
                            <div className={styles.cardTitle}>Trusted Experience</div>
                            <div className={styles.cardSub}>14,000+ happy patients</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <div className={styles.wave}>
                <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,64 C240,100 480,0 720,50 C960,100 1200,0 1440,64 L1440,100 L0,100 Z" fill="white" />
                </svg>
            </div>
        </section>
    )
}
