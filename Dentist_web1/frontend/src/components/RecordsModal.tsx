'use client'
import { User } from '@/context/AuthContext'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
    FaCalendarAlt,
    FaCheckCircle,
    FaClock,
    FaFileMedical,
    FaTimes,
    FaTooth,
} from 'react-icons/fa'
import styles from './RecordsModal.module.css'

interface DentalRecord {
    id: string
    date: string
    treatment: string
    doctor: string
    notes: string
    status: 'Completed' | 'Upcoming' | 'Cancelled'
}

const SAMPLE_RECORDS: DentalRecord[] = [
    {
        id: '001',
        date: 'Jan 15, 2026',
        treatment: 'Dental Cleaning & Polishing',
        doctor: 'Dr. Priya Sharma',
        notes: 'Routine cleaning. Excellent oral hygiene maintained.',
        status: 'Completed',
    },
    {
        id: '002',
        date: 'Nov 20, 2025',
        treatment: 'Teeth Whitening Session',
        doctor: 'Dr. Rajan Mehta',
        notes: 'In-office bleaching. 3 shades lighter achieved.',
        status: 'Completed',
    },
    {
        id: '003',
        date: 'Sep 05, 2025',
        treatment: 'Root Canal Treatment',
        doctor: 'Dr. Anita Bose',
        notes: 'Lower right molar. Treatment completed successfully.',
        status: 'Completed',
    },
    {
        id: '004',
        date: 'Mar 10, 2026',
        treatment: 'Orthodontic Consultation',
        doctor: 'Dr. Priya Sharma',
        notes: 'Initial assessment for braces. Scheduled follow-up.',
        status: 'Upcoming',
    },
]

const STATUS_CONFIG = {
    Completed: { icon: <FaCheckCircle />, color: '#06D6A0', bg: '#06D6A018' },
    Upcoming: { icon: <FaClock />, color: '#FFB703', bg: '#FFB70318' },
    Cancelled: { icon: <FaTimes />, color: '#e53e3e', bg: '#e53e3e18' },
}

interface RecordsModalProps {
    user: User
    onClose: () => void
}

export default function RecordsModal({ user, onClose }: RecordsModalProps) {
    const [records, setRecords] = useState<DentalRecord[]>([])

    useEffect(() => {
        // Load from localStorage if available, otherwise use sample records
        try {
            const key = `dc_records_${user.email}`
            const stored = localStorage.getItem(key)
            if (stored) {
                const parsed = JSON.parse(stored) as DentalRecord[]
                setRecords(parsed.length ? parsed : SAMPLE_RECORDS)
            } else {
                setRecords(SAMPLE_RECORDS)
            }
        } catch {
            setRecords(SAMPLE_RECORDS)
        }
    }, [user.email])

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

                    <button className={styles.closeBtn} onClick={onClose} aria-label="Close records">
                        <FaTimes />
                    </button>

                    <motion.div
                        className={styles.headerIconWrap}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.12, type: 'spring', stiffness: 280, damping: 22 }}
                    >
                        <FaTooth className={styles.headerIcon} />
                    </motion.div>

                    <motion.div
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.18, duration: 0.35 }}
                    >
                        <div className={styles.headerTitle}>My Dental Records</div>
                        <div className={styles.headerSub}>
                            {records.length} record{records.length !== 1 ? 's' : ''} found for {user.name}
                        </div>
                    </motion.div>
                </div>

                {/* Body */}
                <div className={styles.body}>
                    {/* Summary pills */}
                    <motion.div
                        className={styles.summaryRow}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.24, duration: 0.35 }}
                    >
                        {[
                            { label: 'Total', value: records.length, color: '#0077B6' },
                            { label: 'Completed', value: records.filter(r => r.status === 'Completed').length, color: '#06D6A0' },
                            { label: 'Upcoming', value: records.filter(r => r.status === 'Upcoming').length, color: '#FFB703' },
                        ].map(pill => (
                            <div key={pill.label} className={styles.summaryPill} style={{ borderColor: pill.color + '40' }}>
                                <span className={styles.pillValue} style={{ color: pill.color }}>{pill.value}</span>
                                <span className={styles.pillLabel}>{pill.label}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* Section title */}
                    <div className={styles.sectionLabel}>
                        <FaFileMedical style={{ color: '#0077B6' }} />
                        Treatment History
                    </div>

                    {/* Records list */}
                    {records.length === 0 ? (
                        <motion.div
                            className={styles.emptyState}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <FaFileMedical className={styles.emptyIcon} />
                            <p className={styles.emptyTitle}>No records yet</p>
                            <p className={styles.emptySub}>Your dental history will appear here after your first visit.</p>
                        </motion.div>
                    ) : (
                        <div className={styles.recordsList}>
                            {records.map((rec, i) => {
                                const cfg = STATUS_CONFIG[rec.status]
                                return (
                                    <motion.div
                                        key={rec.id}
                                        className={styles.recordCard}
                                        initial={{ x: 30, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: 0.3 + i * 0.08, duration: 0.38 }}
                                        whileHover={{ y: -3, boxShadow: '0 12px 36px rgba(0,119,182,0.14)' }}
                                    >
                                        {/* Timeline dot */}
                                        <div className={styles.timelineDot} style={{ background: cfg.color }} />
                                        <div className={styles.cardContent}>
                                            <div className={styles.cardTop}>
                                                <span className={styles.cardTreatment}>{rec.treatment}</span>
                                                <span
                                                    className={styles.statusBadge}
                                                    style={{ color: cfg.color, background: cfg.bg }}
                                                >
                                                    {cfg.icon}
                                                    {rec.status}
                                                </span>
                                            </div>
                                            <div className={styles.cardMeta}>
                                                <span className={styles.cardMetaItem}>
                                                    <FaCalendarAlt style={{ color: '#0077B6' }} />
                                                    {rec.date}
                                                </span>
                                                <span className={styles.cardMetaItem}>
                                                    <FaTooth style={{ color: '#00B4D8' }} />
                                                    {rec.doctor}
                                                </span>
                                            </div>
                                            <p className={styles.cardNotes}>{rec.notes}</p>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    )}

                    <motion.button
                        className={styles.closeFooterBtn}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.35 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={onClose}
                    >
                        Close Records
                    </motion.button>
                </div>
            </motion.div>
        </AnimatePresence>
    )
}
