'use client'
import { useAuth } from '@/context/AuthContext'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FaClock, FaEnvelope, FaLock, FaPhone, FaRegCalendarCheck, FaTooth, FaUser } from 'react-icons/fa'
import styles from './BookAppointment.module.css'

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

const DEFAULT_SERVICES = ['Teeth Cleaning', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Cosmetic Dentistry']
const DEFAULT_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM']

export default function BookAppointment() {
    const { user } = useAuth()

    const [services, setServices] = useState<string[]>(DEFAULT_SERVICES)
    const [timeSlots, setTimeSlots] = useState<string[]>(DEFAULT_SLOTS)
    const [unavailable, setUnavailable] = useState<string[]>([])

    const [form, setForm] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        email: user?.email || '',
        service: '',
        date: '',
        time: '',
    })
    const [submitted, setSubmitted] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    // Load booking config (services, slots, unavailable) from backend
    useEffect(() => {
        fetch(`${BACKEND}/api/booking-config`)
            .then(r => r.json())
            .then(cfg => {
                if (cfg.services?.length) setServices(cfg.services)
                if (cfg.timeSlots?.length) setTimeSlots(cfg.timeSlots)
                if (cfg.unavailableSlots) setUnavailable(cfg.unavailableSlots)
            })
            .catch(() => { /* use defaults */ })
    }, [])

    // Pre-fill name/phone/email when user logs in
    useEffect(() => {
        if (user) setForm(f => ({ ...f, name: user.name || '', phone: user.phone || '', email: user.email || '' }))
    }, [user])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        if (!form.time) { setError('Please select a time slot.'); return; }

        setSubmitting(true)
        try {
            const res = await fetch(`${BACKEND}/api/appointments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    patientName: form.name,
                    mobileNumber: form.phone,
                    email: form.email,
                    dateISO: form.date,
                    time: form.time,
                    service: form.service,
                    status: 'PENDING'
                })
            })
            if (!res.ok) {
                const err = await res.json().catch(() => ({}))
                throw new Error((err as { error?: string }).error || 'Booking failed')
            }
            setSubmitted(true)
            setForm({ name: user?.name || '', phone: user?.phone || '', email: user?.email || '', service: '', date: '', time: '' })
            setTimeout(() => setSubmitted(false), 5000)
        } catch (err) {
            setError((err as Error).message || 'Could not connect to server. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <section id="appointment" className={`${styles.section} section`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Info side */}
                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-label"><FaRegCalendarCheck /> Appointments</span>
                        <h2 className="section-title">Book Your Visit Today</h2>
                        <p className={styles.desc}>
                            Schedule your appointment online in minutes. Choose your preferred service,
                            date, and available time slot.
                        </p>

                        <div className={styles.highlights}>
                            <div className={styles.highlight}><FaClock /> Same-day appointments available</div>
                            <div className={styles.highlight}><FaTooth /> All services covered</div>
                            <div className={styles.highlight}><FaUser /> Personal consultation included</div>
                        </div>

                        {/* Time slot legend */}
                        <div className={styles.legend}>
                            <span className={styles.legendAvailable}></span> Available
                            <span className={styles.legendUnavail}></span> Unavailable
                            <span className={styles.legendSelected}></span> Selected
                        </div>
                    </motion.div>

                    {/* Form side */}
                    <motion.div
                        className={styles.formWrap}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        {/* ── LOGIN GATE ── */}
                        {!user ? (
                            <motion.div
                                className={styles.loginGate}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4 }}
                            >
                                <div className={styles.gateIconWrap}>
                                    <FaLock className={styles.gateIcon} />
                                </div>
                                <h3 className={styles.gateTitle}>Login Required</h3>
                                <p className={styles.gateSub}>
                                    Please sign in to your patient account to book an appointment.
                                    It&apos;s quick and free!
                                </p>
                                <div className={styles.gateActions}>
                                    <Link href="/auth" className={styles.gateBtn}>
                                        <FaUser /> Login / Sign Up
                                    </Link>
                                </div>
                                <p className={styles.gateNote}>
                                    <FaTooth style={{ fontSize: 12 }} /> Your data is safe and only used for booking
                                </p>
                            </motion.div>
                        ) : submitted ? (
                            <motion.div className={styles.success} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                                <FaRegCalendarCheck className={styles.successIcon} />
                                <h3>Appointment Confirmed!</h3>
                                <p>We will contact you shortly to confirm your booking.</p>
                            </motion.div>
                        ) : (
                            <form className={styles.form} onSubmit={handleSubmit}>
                                <div className={styles.row}>
                                    <div className={styles.field}>
                                        <label><FaUser /> Full Name</label>
                                        <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                                    </div>
                                    <div className={styles.field}>
                                        <label><FaPhone /> Phone</label>
                                        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" required />
                                    </div>
                                </div>
                                <div className={styles.field}>
                                    <label><FaEnvelope /> Email Address</label>
                                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required />
                                </div>
                                <div className={styles.row}>
                                    <div className={styles.field}>
                                        <label><FaTooth /> Service</label>
                                        <select name="service" value={form.service} onChange={handleChange} required>
                                            <option value="">Select service</option>
                                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                    <div className={styles.field}>
                                        <label><FaRegCalendarCheck /> Date</label>
                                        <input type="date" name="date" value={form.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} />
                                    </div>
                                </div>

                                {/* Time slots */}
                                <div className={styles.slotsWrap}>
                                    <label className={styles.slotsLabel}><FaClock /> Select Time Slot</label>
                                    <div className={styles.slots}>
                                        {timeSlots.map(t => {
                                            const isUnavail = unavailable.includes(t)
                                            const isSelected = form.time === t
                                            return (
                                                <button
                                                    type="button"
                                                    key={t}
                                                    disabled={isUnavail}
                                                    onClick={() => !isUnavail && setForm({ ...form, time: t })}
                                                    className={`${styles.slot} ${isUnavail ? styles.slotUnavail : ''} ${isSelected ? styles.slotSelected : ''}`}
                                                >
                                                    {t}
                                                </button>
                                            )
                                        })}
                                    </div>
                                </div>

                                {/* Error message */}
                                {error && (
                                    <div style={{ padding: '0.65rem 0.9rem', borderRadius: 10, fontSize: '0.85rem', fontWeight: 500, background: 'rgba(229,62,62,0.14)', border: '1px solid rgba(229,62,62,0.3)', color: '#fc8181', marginTop: '0.5rem' }}>
                                        ⚠️ {error}
                                    </div>
                                )}

                                <button type="submit" className={styles.submit} disabled={submitting}>
                                    {submitting ? 'Booking…' : <>Confirm Appointment <FaRegCalendarCheck /></>}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
