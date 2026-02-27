'use client'
import { useAuth } from '@/context/AuthContext'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { FaCalendarCheck, FaChevronDown, FaSignOutAlt, FaTooth, FaUser } from 'react-icons/fa'
import { MdDashboard } from 'react-icons/md'
import styles from './UserProfile.module.css'

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('')
}

interface UserProfileProps {
    scrolled?: boolean
    onOpenPanel?: (panel: 'profile' | 'records') => void
}

export default function UserProfile({ scrolled = false, onOpenPanel }: UserProfileProps) {
    const { user, logout } = useAuth()
    const [open, setOpen] = useState(false)
    const wrapRef = useRef<HTMLDivElement>(null)

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    if (!user) return null

    const initials = getInitials(user.name)

    const handleLogout = () => {
        setOpen(false)
        logout()
    }

    const handleOpenPanel = (panel: 'profile' | 'records') => {
        setOpen(false)
        onOpenPanel?.(panel)
    }

    return (
        <div className={styles.container} ref={wrapRef}>
            {/* Avatar Button */}
            <button
                className={`${styles.avatarBtn} ${scrolled ? styles.scrolled : ''}`}
                onClick={() => setOpen(v => !v)}
                aria-label="Open profile menu"
                aria-expanded={open}
            >
                {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className={styles.avatarPhoto} />
                ) : (
                    <div className={styles.avatar}>{initials}</div>
                )}
                <span className={styles.onlineDot} />
                <FaChevronDown className={`${styles.chevron} ${scrolled ? styles.chevronScrolled : ''} ${open ? styles.chevronOpen : ''}`} />
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className={styles.dropdownWrap}
                        initial={{ opacity: 0, scale: 0.92, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: -8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'top right' }}
                    >
                        <div className={styles.dropdown}>
                            {/* Header */}
                            <div className={styles.dropHeader}>
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} className={styles.dropAvatarPhoto} />
                                ) : (
                                    <div className={styles.dropAvatar}>{initials}</div>
                                )}
                                <div className={styles.dropName}>{user.name}</div>
                                <div className={styles.dropEmail}>{user.email}</div>
                            </div>

                            {/* Stats */}
                            <div className={styles.statsRow}>
                                <div className={styles.stat}>
                                    <span className={styles.statValue}>{user.appointmentsBooked}</span>
                                    <span className={styles.statLabel}>Appointments</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statValue}>Patient</span>
                                    <span className={styles.statLabel}>Role</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statValue} style={{ fontSize: '0.75rem' }}>{user.memberSince}</span>
                                    <span className={styles.statLabel}>Member Since</span>
                                </div>
                            </div>

                            {/* Menu */}
                            <div className={styles.menuSection}>
                                <button
                                    className={styles.menuItem}
                                    onClick={() => handleOpenPanel('profile')}
                                >
                                    <span className={styles.menuItemIcon}><FaUser /></span>
                                    My Profile
                                </button>
                                <button className={styles.menuItem}>
                                    <span className={styles.menuItemIcon}><MdDashboard /></span>
                                    Dashboard
                                </button>
                                <button
                                    className={styles.menuItem}
                                    onClick={() => {
                                        setOpen(false)
                                        document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' })
                                    }}
                                >
                                    <span className={styles.menuItemIcon}><FaCalendarCheck /></span>
                                    Book Appointment
                                </button>
                                <button
                                    className={styles.menuItem}
                                    onClick={() => handleOpenPanel('records')}
                                >
                                    <span className={styles.menuItemIcon}><FaTooth /></span>
                                    My Records
                                </button>

                                <div className={styles.menuDivider} />

                                <button
                                    className={`${styles.menuItem} ${styles.logoutItem}`}
                                    onClick={handleLogout}
                                >
                                    <span className={styles.menuItemIcon}><FaSignOutAlt /></span>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
