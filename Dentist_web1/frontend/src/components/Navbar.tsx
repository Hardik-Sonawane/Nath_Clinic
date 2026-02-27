'use client'
import { useAuth } from '@/context/AuthContext'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
    FaBars,
    FaCalendarCheck,
    FaFileMedical,
    FaPhone,
    FaSignOutAlt,
    FaTimes,
    FaTooth,
    FaUser,
} from 'react-icons/fa'
import styles from './Navbar.module.css'
import ProfileModal from './ProfileModal'
import RecordsModal from './RecordsModal'
import UserProfile from './UserProfile'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Results', href: '#results' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
]

type ActivePanel = 'profile' | 'records' | null

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [activePanel, setActivePanel] = useState<ActivePanel>(null)
    const { user, logout } = useAuth()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleLink = (href: string) => {
        setOpen(false)
        const el = document.querySelector(href)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    const openPanel = (panel: ActivePanel) => {
        setOpen(false)
        setActivePanel(panel)
    }

    const closePanel = () => setActivePanel(null)

    const mobileInitials = user
        ? user.name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('')
        : ''

    return (
        <>
            <motion.nav
                className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <div className={styles.container}>
                    {/* Logo */}
                    <a className={styles.logo} href="#home" onClick={() => handleLink('#home')}>
                        <FaTooth className={styles.logoIcon} />
                        <span>Nath&nbsp;<strong>Dental Care</strong></span>
                    </a>

                    {/* Desktop links */}
                    <ul className={styles.links}>
                        {navLinks.map((l) => (
                            <li key={l.label}>
                                <button onClick={() => handleLink(l.href)} className={styles.link}>
                                    {l.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Actions */}
                    <div className={styles.actions}>
                        <a href="tel:+917066244645" className={styles.phone}>
                            <FaPhone /> +91 70662 44645
                        </a>

                        {user ? (
                            <UserProfile scrolled={scrolled} onOpenPanel={openPanel} />
                        ) : (
                            <>
                                <Link href="/auth" className={styles.loginBtn}>
                                    <FaUser /> Login
                                </Link>
                                <button className={styles.cta} onClick={() => handleLink('#appointment')}>
                                    Book Now
                                </button>
                            </>
                        )}
                    </div>

                    {/* Hamburger */}
                    <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Menu">
                        {open ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile menu */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            className={styles.mobileMenu}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {navLinks.map((l) => (
                                <button key={l.label} className={styles.mobileLink} onClick={() => handleLink(l.href)}>
                                    {l.label}
                                </button>
                            ))}

                            {user ? (
                                <div className={styles.mobileUserSection}>
                                    {/* User info header */}
                                    <div className={styles.mobileUserInfo}>
                                        <div className={styles.mobileAvatarWrap}>
                                            {user.avatar ? (
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className={styles.mobileAvatarImg}
                                                />
                                            ) : (
                                                <div className={styles.mobileAvatar}>{mobileInitials}</div>
                                            )}
                                            <span className={styles.mobileOnlineDot} />
                                        </div>
                                        <div>
                                            <div className={styles.mobileUserName}>{user.name}</div>
                                            <div className={styles.mobileUserEmail}>{user.email}</div>
                                        </div>
                                    </div>

                                    {/* Stats row */}
                                    <div className={styles.mobileStatsRow}>
                                        <div className={styles.mobileStat}>
                                            <span className={styles.mobileStatValue}>{user.appointmentsBooked}</span>
                                            <span className={styles.mobileStatLabel}>Appts</span>
                                        </div>
                                        <div className={styles.mobileStat}>
                                            <span className={styles.mobileStatValue}>Patient</span>
                                            <span className={styles.mobileStatLabel}>Role</span>
                                        </div>
                                        <div className={styles.mobileStat}>
                                            <span className={styles.mobileStatValue} style={{ fontSize: '0.65rem' }}>{user.memberSince}</span>
                                            <span className={styles.mobileStatLabel}>Since</span>
                                        </div>
                                    </div>

                                    {/* Action buttons */}
                                    <div className={styles.mobileActions}>
                                        <button
                                            className={styles.mobileActionBtn}
                                            onClick={() => openPanel('profile')}
                                        >
                                            <span className={styles.mobileActionIcon} style={{ background: '#EAF5FF', color: '#0077B6' }}>
                                                <FaUser />
                                            </span>
                                            My Profile
                                        </button>

                                        <button
                                            className={styles.mobileActionBtn}
                                            onClick={() => {
                                                setOpen(false)
                                                document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })
                                            }}
                                        >
                                            <span className={styles.mobileActionIcon} style={{ background: '#E6FFF7', color: '#06D6A0' }}>
                                                <FaCalendarCheck />
                                            </span>
                                            Book Appointment
                                        </button>

                                        <button
                                            className={styles.mobileActionBtn}
                                            onClick={() => openPanel('records')}
                                        >
                                            <span className={styles.mobileActionIcon} style={{ background: '#FFF8E6', color: '#FFB703' }}>
                                                <FaFileMedical />
                                            </span>
                                            My Records
                                        </button>

                                        <button
                                            className={`${styles.mobileActionBtn} ${styles.mobileLogout}`}
                                            onClick={() => { setOpen(false); logout() }}
                                        >
                                            <span className={styles.mobileActionIcon} style={{ background: '#FFF5F5', color: '#e53e3e' }}>
                                                <FaSignOutAlt />
                                            </span>
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 16px' }}>
                                    <Link href="/auth" className={styles.mobileLoginBtn} onClick={() => setOpen(false)}>
                                        <FaUser /> Login / Sign Up
                                    </Link>
                                    <button className={styles.cta} onClick={() => handleLink('#appointment')}>
                                        Book Appointment
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>

            {/* Modals — rendered outside nav so they cover full screen */}
            <AnimatePresence>
                {activePanel === 'profile' && user && (
                    <ProfileModal user={user} onClose={closePanel} />
                )}
            </AnimatePresence>

            <AnimatePresence>
                {activePanel === 'records' && user && (
                    <RecordsModal user={user} onClose={closePanel} />
                )}
            </AnimatePresence>
        </>
    )
}
