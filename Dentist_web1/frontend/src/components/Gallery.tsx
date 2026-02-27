'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FaAward, FaChartLine, FaChevronDown, FaChevronUp, FaImages, FaSmile, FaUsers } from 'react-icons/fa'
import styles from './Gallery.module.css'

type StatIconType = 'users' | 'smile' | 'chart' | 'award'
type Stat = { iconType: StatIconType; value: string; label: string; desc: string }

const stats: Stat[] = [
    { iconType: 'users', value: '14,000+', label: 'Patients Served', desc: 'Across Nath Dental Care' },
    { iconType: 'smile', value: '98%', label: 'Success Rate', desc: 'Across all procedures' },
    { iconType: 'chart', value: '5+', label: 'Years of Experience', desc: 'Caring for Shevgaon smiles' },
    { iconType: 'award', value: '4.8/5', label: 'Average Rating', desc: 'Based on patient feedback' },
]

/** Hard-coded fallback images (used when no admin content exists) */
const DEFAULT_IMAGES = [
    { src: '/assets/gallery/poster.jpeg', alt: 'Nath Dental Care - Clinic Poster' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (1).jpeg', alt: 'Nath Dental Care - Clinic View 1' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (2).jpeg', alt: 'Nath Dental Care - Clinic View 2' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM.jpeg', alt: 'Nath Dental Care - Clinic View 3' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (1).jpeg', alt: 'Nath Dental Care - Clinic View 4' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (2).jpeg', alt: 'Nath Dental Care - Clinic View 5' },
    { src: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM.jpeg', alt: 'Nath Dental Care - Clinic View 6' },
]

const INITIAL_DISPLAY = 6
const LOAD_MORE_COUNT = 6

function StatIcon({ type }: { type: StatIconType }) {
    if (type === 'users') return <FaUsers />
    if (type === 'smile') return <FaSmile />
    if (type === 'chart') return <FaChartLine />
    return <FaAward />
}

/** Fetch gallery images from the backend API */
async function fetchAdminGallery(): Promise<{ src: string; alt: string }[] | null> {
    try {
        const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'
        const res = await fetch(`${BACKEND}/api/gallery`, { cache: 'no-store' })
        if (!res.ok) return null
        const data = await res.json()
        if (!data?.length) return null
        return data.map((g: { imageUrl: string; altText?: string; title?: string }) => ({
            src: g.imageUrl,
            alt: g.altText || g.title || 'Nath Dental Care'
        }))
    } catch {
        return null
    }
}

export default function Gallery() {
    const [images, setImages] = useState(DEFAULT_IMAGES)
    const [visibleCount, setVisibleCount] = useState(INITIAL_DISPLAY)

    useEffect(() => {
        fetchAdminGallery().then(imgs => {
            if (imgs && imgs.length > 0) setImages(imgs)
        })
    }, [])

    const visibleImages = images.slice(0, visibleCount)
    const hasMore = visibleCount < images.length
    const showAll = visibleCount >= images.length
    const showViewLess = visibleCount > INITIAL_DISPLAY

    return (
        <section id="gallery" className={`${styles.gallery} section bg-alt`}>
            <div className="container">
                <motion.div className={styles.header}
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaImages /> Gallery</span>
                    <h2 className="section-title">Our Achievements &amp; Clinic</h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Proven results from thousands of happy patients and our modern clinic facilities.
                    </p>
                </motion.div>

                <div className={styles.statsGrid}>
                    {stats.map((s, i) => (
                        <motion.div key={s.label} className={styles.statCard}
                            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }}>
                            <span className={styles.statIcon}><StatIcon type={s.iconType} /></span>
                            <span className={styles.statValue}>{s.value}</span>
                            <span className={styles.statLabel}>{s.label}</span>
                            <span className={styles.statDesc}>{s.desc}</span>
                        </motion.div>
                    ))}
                </div>

                <div className={styles.clinicGrid}>
                    {visibleImages.map((img, i) => (
                        <motion.div key={img.src + i} className={styles.clinicItem}
                            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ scale: 1.02 }}>
                            <div className={styles.imageWrapper}>
                                {img.src.startsWith('data:') ? (
                                    /* base64 from admin — use plain <img> since Next/Image can't handle data: URLs */
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={img.src} alt={img.alt}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <Image src={img.src} alt={img.alt} fill
                                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                        className={styles.image} style={{ objectFit: 'cover' }} />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div className={styles.viewMoreContainer} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {hasMore && <button onClick={() => setVisibleCount(p => Math.min(p + LOAD_MORE_COUNT, images.length))} className={styles.viewMoreBtn}>View More <FaChevronDown /></button>}
                    {showAll && <div className={styles.viewAllText}>Showing All</div>}
                    {showViewLess && <button onClick={() => setVisibleCount(INITIAL_DISPLAY)} className={styles.viewLessBtn}>View Less <FaChevronUp /></button>}
                </motion.div>
            </div>
        </section>
    )
}
