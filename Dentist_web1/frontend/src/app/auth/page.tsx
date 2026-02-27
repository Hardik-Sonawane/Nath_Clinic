'use client'
import { useAuth } from '@/context/AuthContext'
import { AnimatePresence, motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { FaArrowLeft, FaCheck, FaEnvelope, FaEye, FaEyeSlash, FaLock, FaPhone, FaTooth, FaUser } from 'react-icons/fa'
import { MdErrorOutline } from 'react-icons/md'
import styles from './auth.module.css'

type Mode = 'signin' | 'signup'

// Particle configuration
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 10}s`,
    size: `${3 + Math.random() * 5}px`,
}))

export default function AuthPage() {
    const { user, login, signup } = useAuth()
    const router = useRouter()
    const [mode, setMode] = useState<Mode>('signin')
    const [showSuccess, setShowSuccess] = useState(false)

    // form state
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [showPw, setShowPw] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [loading, setLoading] = useState(false)
    const [hasError, setHasError] = useState(false)

    // Redirect if already logged in
    useEffect(() => {
        if (user) router.replace('/')
    }, [user, router])

    const particles = useMemo(() => PARTICLES, [])

    const resetForm = () => {
        setName('')
        setEmail('')
        setPhone('')
        setPassword('')
        setErrorMsg('')
        setHasError(false)
        setShowPw(false)
    }

    const switchMode = (m: Mode) => {
        setMode(m)
        resetForm()
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setErrorMsg('')
        setHasError(false)
        setLoading(true)

        // Tiny delay to show feedback
        await new Promise(r => setTimeout(r, 600))

        let result: { success: boolean; error?: string }

        if (mode === 'signup') {
            if (!name.trim() || name.trim().length < 2) {
                setErrorMsg('Please enter your full name (at least 2 characters).')
                setHasError(true)
                setLoading(false)
                return
            }
            if (!/\S+@\S+\.\S+/.test(email)) {
                setErrorMsg('Please enter a valid email address.')
                setHasError(true)
                setLoading(false)
                return
            }
            if (password.length < 6) {
                setErrorMsg('Password must be at least 6 characters long.')
                setHasError(true)
                setLoading(false)
                return
            }
            result = signup(name.trim(), email.trim(), phone.trim(), password)
        } else {
            result = login(email.trim(), password)
        }

        setLoading(false)

        if (!result.success) {
            setErrorMsg(result.error || 'Something went wrong.')
            setHasError(true)
            return
        }

        // Success
        setShowSuccess(true)
        setTimeout(() => router.replace('/'), 1500)
    }

    return (
        <div className={styles.page}>
            {/* Floating particles */}
            <div className={styles.particles}>
                {particles.map(p => (
                    <span
                        key={p.id}
                        className={styles.particle}
                        style={{
                            left: p.left,
                            width: p.size,
                            height: p.size,
                            animationDuration: p.duration,
                            animationDelay: p.delay,
                            bottom: '-10px',
                        }}
                    />
                ))}
            </div>

            {/* Back to home */}
            <a href="/" className={styles.backBtn}>
                <FaArrowLeft /> Back to Home
            </a>

            {/* Card */}
            <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Brand */}
                <div className={styles.brand}>
                    <FaTooth className={styles.brandIcon} />
                    <span className={styles.brandName}>
                        Nath&nbsp;<span>Dental Care</span>
                    </span>
                </div>

                <AnimatePresence mode="wait">
                    {showSuccess ? (
                        <motion.div
                            key="success"
                            className={styles.successCard}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className={styles.successIcon}><FaCheck /></div>
                            <div className={styles.successTitle}>
                                {mode === 'signup' ? 'Account Created! 🎉' : 'Welcome Back! 👋'}
                            </div>
                            <div className={styles.successSub}>Redirecting you to the homepage…</div>
                        </motion.div>
                    ) : (
                        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <h1 className={styles.title}>
                                {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
                            </h1>
                            <p className={styles.subtitle}>
                                {mode === 'signin'
                                    ? 'Sign in to your patient account'
                                    : 'Join Nath Dental Care today'}
                            </p>

                            {/* Tabs */}
                            <div className={styles.tabs}>
                                <button
                                    type="button"
                                    className={`${styles.tab} ${mode === 'signin' ? styles.active : ''}`}
                                    onClick={() => switchMode('signin')}
                                >
                                    Sign In
                                </button>
                                <button
                                    type="button"
                                    className={`${styles.tab} ${mode === 'signup' ? styles.active : ''}`}
                                    onClick={() => switchMode('signup')}
                                >
                                    Sign Up
                                </button>
                            </div>

                            {/* Error */}
                            <AnimatePresence>
                                {errorMsg && (
                                    <motion.div
                                        className={styles.errorMsg}
                                        initial={{ opacity: 0, y: -8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -8 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <MdErrorOutline size={16} /> {errorMsg}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Form */}
                            <AnimatePresence mode="wait">
                                <motion.form
                                    key={mode}
                                    className={styles.form}
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 0, x: mode === 'signup' ? 30 : -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: mode === 'signup' ? -30 : 30 }}
                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                >
                                    {mode === 'signup' && (
                                        <div className={styles.formRow}>
                                            <div className={styles.field}>
                                                <label className={styles.label}><FaUser /> Full Name</label>
                                                <div className={styles.inputWrap}>
                                                    <FaUser className={styles.inputIcon} />
                                                    <input
                                                        className={`${styles.input} ${hasError && !name ? styles.error : ''}`}
                                                        type="text"
                                                        placeholder="Your full name"
                                                        value={name}
                                                        onChange={e => setName(e.target.value)}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className={styles.field}>
                                                <label className={styles.label}><FaPhone /> Phone</label>
                                                <div className={styles.inputWrap}>
                                                    <FaPhone className={styles.inputIcon} />
                                                    <input
                                                        className={styles.input}
                                                        type="tel"
                                                        placeholder="+91 00000 00000"
                                                        value={phone}
                                                        onChange={e => setPhone(e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className={styles.field}>
                                        <label className={styles.label}><FaEnvelope /> Email Address</label>
                                        <div className={styles.inputWrap}>
                                            <FaEnvelope className={styles.inputIcon} />
                                            <input
                                                className={`${styles.input} ${hasError ? styles.error : ''}`}
                                                type="email"
                                                placeholder="you@example.com"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.field}>
                                        <label className={styles.label}><FaLock /> Password</label>
                                        <div className={styles.inputWrap}>
                                            <FaLock className={styles.inputIcon} />
                                            <input
                                                className={`${styles.input} ${hasError ? styles.error : ''}`}
                                                type={showPw ? 'text' : 'password'}
                                                placeholder={mode === 'signup' ? 'Min. 6 characters' : 'Enter password'}
                                                value={password}
                                                onChange={e => setPassword(e.target.value)}
                                                required
                                            />
                                            <button
                                                type="button"
                                                className={styles.eyeBtn}
                                                onClick={() => setShowPw(v => !v)}
                                                aria-label={showPw ? 'Hide password' : 'Show password'}
                                            >
                                                {showPw ? <FaEyeSlash /> : <FaEye />}
                                            </button>
                                        </div>
                                    </div>

                                    <button type="submit" className={styles.submitBtn} disabled={loading}>
                                        {loading ? (
                                            <span className={styles.spinner} />
                                        ) : (
                                            <>
                                                {mode === 'signin' ? 'Sign In to Account' : 'Create My Account'}
                                                <FaTooth />
                                            </>
                                        )}
                                    </button>
                                </motion.form>
                            </AnimatePresence>

                            <div className={styles.divider}>or</div>
                            <p className={styles.switchText}>
                                {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}
                                <button
                                    type="button"
                                    className={styles.switchBtn}
                                    onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
                                >
                                    {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                                </button>
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}
