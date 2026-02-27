/**
 * Seed script — runs on every startup.
 * If a collection is empty, fills it with the default data
 * (same defaults that were previously in store.js).
 */
const { v4: uuidv4 } = require('uuid');

const Gallery = require('../models/Gallery');
const GalleryStat = require('../models/GalleryStat');
const Result = require('../models/Result');
const Offer = require('../models/Offer');
const Contact = require('../models/Contact');
const Faq = require('../models/Faq');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');
const Doctor = require('../models/Doctor');
const BookingConfig = require('../models/BookingConfig');

const now = () => new Date().toISOString();

async function seedIfEmpty(Model, label, docs) {
    const count = await Model.countDocuments();
    if (count === 0) {
        await Model.insertMany(docs);
        console.log(`✅  Seeded ${label} (${docs.length} items)`);
    } else {
        console.log(`ℹ️   ${label}: ${count} items already in DB — skipping seed`);
    }
}

async function seedAll() {
    const n = now();

    // Gallery
    await seedIfEmpty(Gallery, 'Gallery', [
        { id: 'gallery_1', title: 'Clinic Poster', imageUrl: '/assets/gallery/poster.jpeg', altText: 'Nath Dental Care – Clinic Poster', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_2', title: 'Clinic View 1', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (1).jpeg', altText: 'Nath Dental Care – Clinic View 1', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_3', title: 'Clinic View 2', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (2).jpeg', altText: 'Nath Dental Care – Clinic View 2', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_4', title: 'Clinic View 3', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM.jpeg', altText: 'Nath Dental Care – Clinic View 3', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_5', title: 'Clinic View 4', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (1).jpeg', altText: 'Nath Dental Care – Clinic View 4', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_6', title: 'Clinic View 5', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (2).jpeg', altText: 'Nath Dental Care – Clinic View 5', createdAtISO: n, updatedAtISO: n },
        { id: 'gallery_7', title: 'Clinic View 6', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM.jpeg', altText: 'Nath Dental Care – Clinic View 6', createdAtISO: n, updatedAtISO: n },
    ]);

    // Gallery Stats
    await seedIfEmpty(GalleryStat, 'GalleryStats', [
        { id: 'stat_1', icon: '👥', value: '14,000+', label: 'Patients Served', desc: 'Across Nath Dental Care', order: 0 },
        { id: 'stat_2', icon: '😁', value: '98%', label: 'Success Rate', desc: 'Across all procedures', order: 1 },
        { id: 'stat_3', icon: '🏆', value: '5+', label: 'Years of Experience', desc: 'Caring for Shevgaon smiles', order: 2 },
        { id: 'stat_4', icon: '⭐', value: '4.8/5', label: 'Average Rating', desc: 'Based on patient feedback', order: 3 },
    ]);

    // Results (before/after)
    const resultItems = Array.from({ length: 24 }, (_, i) => {
        const num = i + 1;
        const suffixes = ['', ' (1)', ' (2)'];
        const fileIndex = Math.floor(i / 3);
        const suffix = suffixes[i % 3];
        const baseTime = `2026-02-19 at 9.49.${34 + fileIndex} PM`;
        return {
            id: `result_${num}`,
            title: `Result ${num}`,
            desc: '',
            afterImageUrl: `/assets/results/WhatsApp Image ${baseTime}${suffix}.jpeg`,
            beforeImageUrl: '',
            createdAtISO: n,
            updatedAtISO: n
        };
    });
    await seedIfEmpty(Result, 'Results', resultItems);

    // Offers
    await seedIfEmpty(Offer, 'Offers', [
        { id: 'offer_1', badge: '30% OFF', title: 'First Visit Special', desc: 'New patients get 30% off on their first consultation and cleaning session. Valid for this month only!', active: true, createdAtISO: n, updatedAtISO: n },
        { id: 'offer_2', badge: 'OFFER', title: 'Family Package', desc: 'Book appointments for 3 or more family members and save up to 25% on total treatment costs.', active: true, createdAtISO: n, updatedAtISO: n },
    ]);

    // Contact (singleton)
    const contactCount = await Contact.countDocuments();
    if (contactCount === 0) {
        await Contact.create({
            configKey: 'main',
            clinicName: 'Nath Dental Care',
            address: 'Paithan Road, Shevgaon',
            phonePrimary: '9000000000',
            phoneSecondary: '',
            email: '',
            googleMapsUrl: '',
            openingHours: 'Mon – Sat: 9 AM – 7 PM',
            updatedAtISO: n
        });
        console.log('✅  Seeded Contact');
    } else {
        console.log('ℹ️   Contact: already exists — skipping seed');
    }

    // FAQs
    await seedIfEmpty(Faq, 'FAQs', [
        { id: 'faq_1', question: 'How do I book an appointment?', answer: "You can book an appointment online through our website's 'Book Appointment' section or call us directly.", order: 0, createdAtISO: n, updatedAtISO: n },
        { id: 'faq_2', question: 'Do you accept walk-ins?', answer: 'Yes, we accept walk-ins, but pre-booked appointments are given priority to minimise waiting time.', order: 1, createdAtISO: n, updatedAtISO: n },
        { id: 'faq_3', question: 'Is teeth whitening safe?', answer: 'Absolutely. Our professional teeth-whitening procedures are completely safe and supervised by our expert dentists.', order: 2, createdAtISO: n, updatedAtISO: n },
    ]);

    // Services
    await seedIfEmpty(Service, 'Services', [
        { id: 'service_1', title: 'Teeth Cleaning', desc: 'Professional scaling and polishing to remove plaque, tartar, and surface stains for a healthy, fresh mouth.', createdAtISO: n, updatedAtISO: n },
        { id: 'service_2', title: 'Teeth Whitening', desc: 'Advanced whitening treatments to brighten your smile by up to 8 shades in a single visit.', createdAtISO: n, updatedAtISO: n },
        { id: 'service_3', title: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement using titanium implants for a lifetime of confident smiles.', createdAtISO: n, updatedAtISO: n },
        { id: 'service_4', title: 'Orthodontics & Braces', desc: 'Align your teeth beautifully with traditional braces or modern clear aligners tailored to your lifestyle.', createdAtISO: n, updatedAtISO: n },
        { id: 'service_5', title: 'Root Canal Therapy', desc: 'Pain-free root canal treatments using modern techniques to save your natural tooth and relieve discomfort.', createdAtISO: n, updatedAtISO: n },
        { id: 'service_6', title: 'Cosmetic Dentistry', desc: 'Transform your smile with veneers, bonding, and smile makeovers designed to boost your confidence.', createdAtISO: n, updatedAtISO: n },
    ]);

    // Testimonials
    await seedIfEmpty(Testimonial, 'Testimonials', [
        { id: 'test_1', name: 'प्रिया पाटील', role: 'Software Engineer', initials: 'PP', rating: 5, text: 'Nath Dental Care completely transformed my smile! The team was incredibly professional and kind. My whitening results exceeded all expectations — I am now confident to smile in every photo!', approved: true, createdAtISO: n, updatedAtISO: n },
        { id: 'test_2', name: 'राहुल सोनवणे', role: 'Business Owner', initials: 'RS', rating: 5, text: 'After years of avoiding the dentist, Nath Dental Care made me feel completely at ease. My dental implant looks and feels just like a real tooth. World-class treatment!', approved: true, createdAtISO: n, updatedAtISO: n },
        { id: 'test_3', name: 'सुनीता जाधव', role: 'Teacher', initials: 'SJ', rating: 5, text: 'The entire experience from booking to treatment was seamless. Dr. Mukund explained everything clearly and the orthodontic results are simply amazing. Highly recommend!', approved: true, createdAtISO: n, updatedAtISO: n },
        { id: 'test_4', name: 'मुकेश देशमुख', role: 'Doctor', initials: 'MD', rating: 5, text: 'As a medical professional myself, I appreciate the attention to hygiene, precision, and care at Nath Dental Care. The best dental clinic in the area without question.', approved: true, createdAtISO: n, updatedAtISO: n },
    ]);

    // Doctors
    await seedIfEmpty(Doctor, 'Doctors', [
        { id: 'doctor_1', name: 'Dr. Mukund Sonawane', role: 'Chief Dentist & Dental Surgeon', initials: 'MS', photoUrl: '', order: 0, createdAtISO: n, updatedAtISO: n },
    ]);

    // Booking Config (singleton)
    const bcCount = await BookingConfig.countDocuments();
    if (bcCount === 0) {
        await BookingConfig.create({
            configKey: 'main',
            services: ['Teeth Cleaning', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Cosmetic Dentistry'],
            timeSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
            unavailableSlots: [],
            updatedAtISO: n
        });
        console.log('✅  Seeded BookingConfig');
    } else {
        console.log('ℹ️   BookingConfig: already exists — skipping seed');
    }

    // Appointments — always starts empty (real patient data)
    const apptCount = await require('../models/Appointment').countDocuments();
    console.log(`ℹ️   Appointments: ${apptCount} in DB`);
}

module.exports = { seedAll };
