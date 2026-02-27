'use client'
import { useAuth, User } from '@/context/AuthContext'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import {
    FaCalendarCheck,
    FaCamera,
    FaEnvelope,
    FaPhone,
    FaStar,
    FaTimes,
    FaTooth,
    FaUserCircle,
} from 'react-icons/fa'
import { MdVerified } from 'react-icons/md'
import styles from './ProfileModal.module.css'

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0].toUpperCase())
        .join('')
}

interface ProfileModalProps {
    user: User
    onClose: () => void
}

export default function ProfileModal({ user, onClose }: ProfileModalProps) {
    const { updateAvatar } = useAuth()
    const initials = getInitials(user.name)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const [uploading, setUploading] = useState(false)
    const [previewAvatar, setPreviewAvatar] = useState<string | undefined>(user.avatar)

    const handleAvatarClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        // Validate file type & size (max 2MB)
        if (!file.type.startsWith('image/')) return
        if (file.size > 2 * 1024 * 1024) {
            alert('Please choose an image smaller than 2MB.')
            return
        }

        setUploading(true)
        const reader = new FileReader()
        reader.onload = (ev) => {
            const dataUrl = ev.target?.result as string
            setPreviewAvatar(dataUrl)
            updateAvatar(dataUrl)
            setUploading(false)
        }
        reader.readAsDataURL(file)
        // Reset input so same file can be re-uploaded
        e.target.value = ''
    }

    return (
        <AnimatePresence>
            {/* Backdrop */}
            <motion.div
                className={styles.backdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={onClose}
            />

            {/* Panel */}
            <motion.div
                className={styles.panel}
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            >
                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.headerBg} />
                    <div className={styles.headerOrb1} />
                    <div className={styles.headerOrb2} />

                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close profile">
                        <FaTimes />
                    </button>

                    {/* Clickable avatar with camera overlay */}
                    <motion.div
                        className={styles.avatarWrap}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.15, type: 'spring', stiffness: 280, damping: 22 }}
                    >
                        <button
                            className={styles.avatarBtn}
                            onClick={handleAvatarClick}
                            title="Click to change photo"
                            aria-label="Change profile photo"
                        >
                            {previewAvatar ? (
                                <img
                                    src={previewAvatar}
                                    alt={user.name}
                                    className={styles.avatarImg}
                                />
                            ) : (
                                <div className={styles.avatarCircle}>
                                    {uploading ? '⏳' : initials}
                                </div>
                            )}

                            {/* Camera overlay */}
                            <div className={styles.cameraOverlay}>
                                {uploading ? (
                                    <div className={styles.uploadSpinner} />
                                ) : (
                                    <FaCamera className={styles.cameraIcon} />
                                )}
                            </div>
                        </button>

                        <span className={styles.onlineBadge} />

                        {/* Hidden file input */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                    </motion.div>

                    <motion.div
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.35 }}
                        style={{ textAlign: 'center' }}
                    >
                        <div className={styles.headerName}>{user.name}</div>
                        <div className={styles.headerRole}>
                            <MdVerified className={styles.verifiedIcon} /> Verified Patient
                        </div>
                        <div className={styles.photoHint}>Tap photo to change</div>
                    </motion.div>
                </div>

                {/* Body */}
                <div className={styles.body}>
                    {/* Stats row */}
                    <motion.div
                        className={styles.statsRow}
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.25, duration: 0.35 }}
                    >
                        <div className={styles.statCard}>
                            <FaCalendarCheck className={styles.statIcon} style={{ color: '#0077B6' }} />
                            <span className={styles.statValue}>{user.appointmentsBooked}</span>
                            <span className={styles.statLabel}>Appointments</span>
                        </div>
                        <div className={styles.statCard}>
                            <FaTooth className={styles.statIcon} style={{ color: '#00B4D8' }} />
                            <span className={styles.statValue}>Active</span>
                            <span className={styles.statLabel}>Status</span>
                        </div>
                        <div className={styles.statCard}>
                            <FaStar className={styles.statIcon} style={{ color: '#FFB703' }} />
                            <span className={styles.statValue}>Gold</span>
                            <span className={styles.statLabel}>Membership</span>
                        </div>
                    </motion.div>

                    {/* Info cards */}
                    <div className={styles.infoSection}>
                        <div className={styles.sectionLabel}>Personal Information</div>

                        {[
                            {
                                icon: <FaUserCircle />,
                                label: 'Full Name',
                                value: user.name,
                                color: '#0077B6',
                                delay: 0.3,
                            },
                            {
                                icon: <FaEnvelope />,
                                label: 'Email Address',
                                value: user.email,
                                color: '#00B4D8',
                                delay: 0.36,
                            },
                            {
                                icon: <FaPhone />,
                                label: 'Phone Number',
                                value: user.phone || 'Not provided',
                                color: '#06D6A0',
                                delay: 0.42,
                            },
                            {
                                icon: <FaCalendarCheck />,
                                label: 'Member Since',
                                value: user.memberSince,
                                color: '#FFB703',
                                delay: 0.48,
                            },
                        ].map(({ icon, label, value, color, delay }) => (
                            <motion.div
                                key={label}
                                className={styles.infoCard}
                                initial={{ x: 24, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay, duration: 0.35 }}
                            >
                                <div className={styles.infoIconWrap} style={{ background: `${color}18`, color }}>
                                    {icon}
                                </div>
                                <div className={styles.infoText}>
                                    <span className={styles.infoLabel}>{label}</span>
                                    <span className={styles.infoValue}>{value}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Change photo CTA */}
                    <motion.button
                        className={styles.changePhotoBtn}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.52, duration: 0.35 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAvatarClick}
                    >
                        <FaCamera style={{ fontSize: '14px' }} />
                        {previewAvatar ? 'Change Profile Photo' : 'Upload Profile Photo'}
                    </motion.button>

                    {/* Close CTA */}
                    <motion.button
                        className={styles.editBtn}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.58, duration: 0.35 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onClose}
                    >
                        Close Profile
                    </motion.button>
                </div>
            </motion.div>
        </AnimatePresence>
    )
}
