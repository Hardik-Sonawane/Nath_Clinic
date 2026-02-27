'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { FaChartLine, FaChevronDown, FaChevronUp } from 'react-icons/fa'
import styles from './Results.module.css'

type ItemSize = 'large' | 'small' | 'medium'
type GalleryItem = { src: string; alt: string; size: ItemSize }

const DEFAULT_IMAGES: GalleryItem[] = [
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.34 PM.jpeg', alt: 'Nath Dental Care - Result Image 1', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 2', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 3', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM.jpeg', alt: 'Nath Dental Care - Result Image 4', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 5', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 6', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM.jpeg', alt: 'Nath Dental Care - Result Image 7', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 8', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 9', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM.jpeg', alt: 'Nath Dental Care - Result Image 10', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 11', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 12', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM.jpeg', alt: 'Nath Dental Care - Result Image 13', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 14', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 15', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM.jpeg', alt: 'Nath Dental Care - Result Image 16', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 17', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 18', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM.jpeg', alt: 'Nath Dental Care - Result Image 19', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 20', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM (2).jpeg', alt: 'Nath Dental Care - Result Image 21', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM.jpeg', alt: 'Nath Dental Care - Result Image 22', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.42 PM (1).jpeg', alt: 'Nath Dental Care - Result Image 23', size: 'medium' },
    { src: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.42 PM.jpeg', alt: 'Nath Dental Care - Result Image 24', size: 'medium' },
]

const INITIAL_DISPLAY = 6
const LOAD_MORE_COUNT = 6

/** Fetch result images from the backend API */
async function fetchAdminResults(): Promise<GalleryItem[] | null> {
    try {
        const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'
        const res = await fetch(`${BACKEND}/api/results`, { cache: 'no-store' })
        if (!res.ok) return null
        const data = await res.json()
        if (!data?.length) return null
        const imgs: GalleryItem[] = []
        for (const r of data) {
            if (r.beforeImageUrl) imgs.push({ src: r.beforeImageUrl, alt: `Before – ${r.title}`, size: 'medium' })
            if (r.afterImageUrl) imgs.push({ src: r.afterImageUrl, alt: `After – ${r.title}`, size: 'medium' })
        }
        return imgs.length ? imgs : null
    } catch {
        return null
    }
}

export default function Results() {
    const [images, setImages] = useState<GalleryItem[]>(DEFAULT_IMAGES)
    const [visibleCount, setVisibleCount] = useState(INITIAL_DISPLAY)

    useEffect(() => {
        fetchAdminResults().then(imgs => {
            if (imgs && imgs.length > 0) setImages(imgs)
        })
    }, [])

    const visibleImages = images.slice(0, visibleCount)
    const hasMore = visibleCount < images.length
    const showAll = visibleCount >= images.length
    const showViewLess = visibleCount > INITIAL_DISPLAY

    return (
        <section id="results" className={`${styles.results} section`}>
            <div className="container">
                <motion.div className={styles.header}
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaChartLine /> Our Results</span>
                    <h2 className="section-title">Real Smiles, Real Transformations</h2>
                    <p className="section-subtitle" style={{ margin: '0 auto' }}>
                        Browse through our clinic highlights and patient transformations at Nath Dental Care.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {visibleImages.map((item, i) => (
                        <motion.div key={item.src + i}
                            className={`${styles.item} ${styles[item.size]}`}
                            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.02 }}>
                            <div className={styles.imageWrapper}>
                                {item.src.startsWith('data:') ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={item.src} alt={item.alt}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <Image src={item.src} alt={item.alt} fill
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
