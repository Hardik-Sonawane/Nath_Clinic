'use client'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FaChevronDown, FaQuestion } from 'react-icons/fa'
import styles from './FAQ.module.css'

const faqs = [
    { q: 'How often should I visit the dentist?', a: 'We recommend visiting every 6 months for routine checkups and cleaning. Patients with specific dental concerns may need more frequent visits.' },
    { q: 'Is teeth whitening safe?', a: 'Yes! Our professional whitening treatments are completely safe and supervised by experienced dentists. We use clinically-tested formulas that protect your enamel.' },
    { q: 'How long do dental implants last?', a: 'With proper care, dental implants can last a lifetime. The crown part typically lasts 15-20 years before it may need replacement.' },
    { q: 'Do you offer EMI or payment plans?', a: 'Yes, we offer flexible payment plans and EMI options for major treatments. Our team will help you find a plan that works for your budget.' },
    { q: 'Is the procedure painful?', a: 'We use modern local anesthesia and sedation techniques to ensure a painless experience. Most patients are surprised at how comfortable their treatments are.' },
    { q: 'Can I book an appointment online?', a: 'Absolutely! Use our online booking form above to select your preferred date, time slot, and service. You can also call us directly on +91 70662 44645.' },
]

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(null)

    return (
        <section id="faq" className={`${styles.faq} section bg-alt`}>
            <div className="container">
                <motion.div className={styles.header} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <span className="section-label"><FaQuestion /> FAQ</span>
                    <h2 className="section-title">Frequently Asked Questions</h2>
                </motion.div>

                <div className={styles.list}>
                    {faqs.map((f, i) => (
                        <motion.div key={i} className={styles.item} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                            <button className={styles.question} onClick={() => setOpen(open === i ? null : i)}>
                                <span>{f.q}</span>
                                <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                                    <FaChevronDown />
                                </motion.span>
                            </button>
                            <AnimatePresence>
                                {open === i && (
                                    <motion.div className={styles.answer} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                                        <p>{f.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
