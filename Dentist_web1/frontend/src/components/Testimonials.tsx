'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaQuoteLeft, FaStar } from 'react-icons/fa'
import styles from './Testimonials.module.css'

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'

type Review = {
    id?: string
    name: string
    role?: string
    rating: number
    text: string
    initials: string
}

const DEFAULT_REVIEWS: Review[] = [
    { id: 'd1', name: 'प्रिया पाटील', role: 'Software Engineer', rating: 5, text: 'Nath Dental Care completely transformed my smile! The team was incredibly professional and kind. My whitening results exceeded all expectations — I am now confident to smile in every photo!', initials: 'PP' },
    { id: 'd2', name: 'राहुल सोनवणे', role: 'Business Owner', rating: 5, text: 'After years of avoiding the dentist, Nath Dental Care made me feel completely at ease. My dental implant looks and feels just like a real tooth. World-class treatment!', initials: 'RS' },
    { id: 'd3', name: 'सुनीता जाधव', role: 'Teacher', rating: 5, text: 'The entire experience from booking to treatment was seamless. Dr. Mukund explained everything clearly and the orthodontic results are simply amazing. Highly recommend!', initials: 'SJ' },
    { id: 'd4', name: 'मुकेश देशमुख', role: 'Doctor', rating: 5, text: 'As a medical professional myself, I appreciate the attention to hygiene, precision, and care at Nath Dental Care. The best dental clinic in the area without question.', initials: 'MD' },
]

export default function Testimonials() {
    const [reviews, setReviews] = useState<Review[]>(DEFAULT_REVIEWS)
    const [idx, setIdx] = useState(0)

    // Fetch approved testimonials from backend
    useEffect(() => {
        fetch(`${BACKEND}/api/testimonials`, { cache: 'no-store' })
            .then(r => r.json())
            .then((data: Review[]) => {
                if (data?.length) setReviews(data)
            })
            .catch(() => { /* use defaults */ })
    }, [])

    // Auto-advance carousel
    useEffect(() => {
        if (reviews.length <= 1) return
        const timer = setInterval(() => setIdx(i => (i + 1) % reviews.length), 4500)
        return () => clearInterval(timer)
    }, [reviews.length])

    // Reset index if reviews change and idx is out of range
    useEffect(() => {
        setIdx(i => Math.min(i, Math.max(reviews.length - 1, 0)))
    }, [reviews.length])

    const r = reviews[idx] ?? reviews[0]
    if (!r) return null

    return (
        <section id="testimonials" className={`${styles.testimonials} section bg-alt`}>
            <div className="container">
                <motion.div className={styles.header} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaStar /> Testimonials</span>
                    <h2 className="section-title">What Our Patients Say</h2>
                </motion.div>

                <div className={styles.carousel}>
                    <button className={styles.arrow} onClick={() => setIdx(i => (i - 1 + reviews.length) % reviews.length)} aria-label="Previous">
                        <FaChevronLeft />
                    </button>

                    <div className={styles.cardWrap}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={idx}
                                className={styles.card}
                                initial={{ opacity: 0, x: 60 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -60 }}
                                transition={{ duration: 0.4 }}
                            >
                                <FaQuoteLeft className={styles.quote} />
                                <p className={styles.text}>{r.text}</p>
                                <div className={styles.stars}>
                                    {Array.from({ length: r.rating }).map((_, i) => <FaStar key={i} className={styles.star} />)}
                                </div>
                                <div className={styles.author}>
                                    <div className={styles.avatar}>{r.initials}</div>
                                    <div>
                                        <div className={styles.name}>{r.name}</div>
                                        {r.role && <div className={styles.role}>{r.role}</div>}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button className={styles.arrow} onClick={() => setIdx(i => (i + 1) % reviews.length)} aria-label="Next">
                        <FaChevronRight />
                    </button>
                </div>

                {/* Dots */}
                <div className={styles.dots}>
                    {reviews.map((_, i) => (
                        <button key={i} className={`${styles.dot} ${i === idx ? styles.dotActive : ''}`} onClick={() => setIdx(i)} />
                    ))}
                </div>
            </div>
        </section>
    )
}
