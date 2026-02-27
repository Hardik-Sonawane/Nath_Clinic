'use client'
import { FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTooth, FaTwitter } from 'react-icons/fa'
import styles from './Footer.module.css'

const links = {
    Services: ['Teeth Cleaning', 'Whitening', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Cosmetic Dentistry'],
    'Quick Links': ['Home', 'About Us', 'Gallery', 'Testimonials', 'Book Appointment', 'Contact'],
}

export default function Footer() {
    const scrollTo = (id: string) => {
        document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' })
    }
    return (
        <footer className={styles.footer}>
            <div className={styles.top}>
                <div className="container">
                    <div className={styles.grid}>
                        {/* Brand */}
                        <div className={styles.brand}>
                            <div className={styles.logo}><FaTooth /> Nath<strong> Dental Care</strong></div>
                            <p className={styles.tagline}>Advanced, gentle dentistry for Paithan Road and surrounding areas.</p>
                            <div className={styles.contact}>
                                <span><FaPhone /> +91 70662 44645</span>
                                <span><FaEnvelope /> sonawanehardik080@gmail.com</span>
                                <span><FaMapMarkerAlt /> Paithan Road, Shevgaon, Maharashtra</span>
                            </div>
                            <div className={styles.socials}>
                                <a href="https://www.facebook.com/share/1C9ZfmWpWb/" aria-label="Facebook"><FaFacebook /></a>
                                <a href="https://www.instagram.com/nath_dental_care?igsh=cmJ0a2U2dWppaG9q" aria-label="Instagram"><FaInstagram /></a>
                                <a href="https://x.com/HardikSona14906" aria-label="Twitter"><FaTwitter /></a>
                                <a href="https://www.linkedin.com/in/hardik-so?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" aria-label="LinkedIn"><FaLinkedin /></a>
                            </div>
                        </div>

                        {/* Link columns */}
                        {Object.entries(links).map(([col, items]) => (
                            <div key={col} className={styles.col}>
                                <h4 className={styles.colTitle}>{col}</h4>
                                <ul className={styles.colList}>
                                    {items.map(item => (
                                        <li key={item}>
                                            <button onClick={() => scrollTo(item.toLowerCase().replace(/\s+/g, ''))}>
                                                {item}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* CTA */}
                        <div className={styles.ctaCol}>
                            <h4 className={styles.colTitle}>Book Appointment</h4>
                            <p className={styles.ctaText}>Ready for your best smile? Book a free consultation today.</p>
                            <button className={styles.ctaBtn} onClick={() => scrollTo('appointment')}>
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className="container">
                    <span>© 2024 Nath Dental Care. All rights reserved.</span>
                    <span>Built with ❤️ for brighter smiles</span>
                </div>
            </div>
        </footer>
    )
}
