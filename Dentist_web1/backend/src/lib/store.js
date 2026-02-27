/**
 * JSON File-based data store.
 * All content is persisted in backend/data/content.json
 * This is the single source of truth for both the admin panel and the frontend website.
 * 
 * Later this can be swapped for a real database (MongoDB recommended) with minimal code changes.
 */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'content.json');

// ── Default content (seeded on first run) ────────────────────────────────────
function getDefaults() {
    const now = new Date().toISOString();
    return {
        gallery: [
            { id: 'gallery_1', title: 'Clinic Poster', imageUrl: '/assets/gallery/poster.jpeg', altText: 'Nath Dental Care – Clinic Poster', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_2', title: 'Clinic View 1', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (1).jpeg', altText: 'Nath Dental Care – Clinic View 1', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_3', title: 'Clinic View 2', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM (2).jpeg', altText: 'Nath Dental Care – Clinic View 2', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_4', title: 'Clinic View 3', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.40 PM.jpeg', altText: 'Nath Dental Care – Clinic View 3', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_5', title: 'Clinic View 4', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (1).jpeg', altText: 'Nath Dental Care – Clinic View 4', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_6', title: 'Clinic View 5', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM (2).jpeg', altText: 'Nath Dental Care – Clinic View 5', createdAtISO: now, updatedAtISO: now },
            { id: 'gallery_7', title: 'Clinic View 6', imageUrl: '/assets/gallery/WhatsApp Image 2026-02-19 at 11.00.41 PM.jpeg', altText: 'Nath Dental Care – Clinic View 6', createdAtISO: now, updatedAtISO: now },
        ],
        galleryStats: [
            { id: 'stat_1', icon: '👥', value: '14,000+', label: 'Patients Served', desc: 'Across Nath Dental Care', order: 0 },
            { id: 'stat_2', icon: '😁', value: '98%', label: 'Success Rate', desc: 'Across all procedures', order: 1 },
            { id: 'stat_3', icon: '🏆', value: '5+', label: 'Years of Experience', desc: 'Caring for Shevgaon smiles', order: 2 },
            { id: 'stat_4', icon: '⭐', value: '4.8/5', label: 'Average Rating', desc: 'Based on patient feedback', order: 3 }
        ],
        results: [
            { id: 'result_1', title: 'Result 1', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.34 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_2', title: 'Result 2', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_3', title: 'Result 3', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_4', title: 'Result 4', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.35 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_5', title: 'Result 5', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_6', title: 'Result 6', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_7', title: 'Result 7', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.36 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_8', title: 'Result 8', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_9', title: 'Result 9', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_10', title: 'Result 10', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.37 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_11', title: 'Result 11', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_12', title: 'Result 12', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_13', title: 'Result 13', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.38 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_14', title: 'Result 14', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_15', title: 'Result 15', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_16', title: 'Result 16', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.39 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_17', title: 'Result 17', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_18', title: 'Result 18', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_19', title: 'Result 19', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.40 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_20', title: 'Result 20', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_21', title: 'Result 21', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM (2).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_22', title: 'Result 22', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.41 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_23', title: 'Result 23', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.42 PM (1).jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
            { id: 'result_24', title: 'Result 24', desc: '', afterImageUrl: '/assets/results/WhatsApp Image 2026-02-19 at 9.49.42 PM.jpeg', beforeImageUrl: '', createdAtISO: now, updatedAtISO: now },
        ],
        offers: [
            { id: 'offer_1', badge: '30% OFF', title: 'First Visit Special', desc: 'New patients get 30% off on their first consultation and cleaning session. Valid for this month only!', active: true, createdAtISO: now, updatedAtISO: now },
            { id: 'offer_2', badge: 'OFFER', title: 'Family Package', desc: 'Book appointments for 3 or more family members and save up to 25% on total treatment costs.', active: true, createdAtISO: now, updatedAtISO: now }
        ],
        contact: {
            clinicName: 'Nath Dental Care',
            address: 'Paithan Road, Shevgaon',
            phonePrimary: '9000000000',
            phoneSecondary: '',
            email: '',
            googleMapsUrl: '',
            openingHours: 'Mon – Sat: 9 AM – 7 PM',
            updatedAtISO: now
        },
        faq: [
            { id: 'faq_1', question: 'How do I book an appointment?', answer: "You can book an appointment online through our website's 'Book Appointment' section or call us directly.", order: 0, createdAtISO: now, updatedAtISO: now },
            { id: 'faq_2', question: 'Do you accept walk-ins?', answer: 'Yes, we accept walk-ins, but pre-booked appointments are given priority to minimise waiting time.', order: 1, createdAtISO: now, updatedAtISO: now },
            { id: 'faq_3', question: 'Is teeth whitening safe?', answer: 'Absolutely. Our professional teeth-whitening procedures are completely safe and supervised by our expert dentists.', order: 2, createdAtISO: now, updatedAtISO: now }
        ],
        services: [
            { id: 'service_1', title: 'Teeth Cleaning', desc: 'Professional scaling and polishing to remove plaque, tartar, and surface stains for a healthy, fresh mouth.', createdAtISO: now, updatedAtISO: now },
            { id: 'service_2', title: 'Teeth Whitening', desc: 'Advanced whitening treatments to brighten your smile by up to 8 shades in a single visit.', createdAtISO: now, updatedAtISO: now },
            { id: 'service_3', title: 'Dental Implants', desc: 'Permanent, natural-looking tooth replacement using titanium implants for a lifetime of confident smiles.', createdAtISO: now, updatedAtISO: now },
            { id: 'service_4', title: 'Orthodontics & Braces', desc: 'Align your teeth beautifully with traditional braces or modern clear aligners tailored to your lifestyle.', createdAtISO: now, updatedAtISO: now },
            { id: 'service_5', title: 'Root Canal Therapy', desc: 'Pain-free root canal treatments using modern techniques to save your natural tooth and relieve discomfort.', createdAtISO: now, updatedAtISO: now },
            { id: 'service_6', title: 'Cosmetic Dentistry', desc: 'Transform your smile with veneers, bonding, and smile makeovers designed to boost your confidence.', createdAtISO: now, updatedAtISO: now },
        ],
        appointments: [],
        testimonials: [
            { id: 'test_1', name: 'प्रिया पाटील', role: 'Software Engineer', initials: 'PP', rating: 5, text: 'Nath Dental Care completely transformed my smile! The team was incredibly professional and kind. My whitening results exceeded all expectations — I am now confident to smile in every photo!', approved: true, createdAtISO: now, updatedAtISO: now },
            { id: 'test_2', name: 'राहुल सोनवणे', role: 'Business Owner', initials: 'RS', rating: 5, text: 'After years of avoiding the dentist, Nath Dental Care made me feel completely at ease. My dental implant looks and feels just like a real tooth. World-class treatment!', approved: true, createdAtISO: now, updatedAtISO: now },
            { id: 'test_3', name: 'सुनीता जाधव', role: 'Teacher', initials: 'SJ', rating: 5, text: 'The entire experience from booking to treatment was seamless. Dr. Mukund explained everything clearly and the orthodontic results are simply amazing. Highly recommend!', approved: true, createdAtISO: now, updatedAtISO: now },
            { id: 'test_4', name: 'मुकेश देशमुख', role: 'Doctor', initials: 'MD', rating: 5, text: 'As a medical professional myself, I appreciate the attention to hygiene, precision, and care at Nath Dental Care. The best dental clinic in the area without question.', approved: true, createdAtISO: now, updatedAtISO: now }
        ],
        doctors: [
            { id: 'doctor_1', name: 'Dr. Mukund Sonawane', role: 'Chief Dentist & Dental Surgeon', initials: 'MS', photoUrl: '', order: 0, createdAtISO: now, updatedAtISO: now }
        ],
        bookingFormConfig: {
            services: ['Teeth Cleaning', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Cosmetic Dentistry'],
            timeSlots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
            unavailableSlots: [],
            updatedAtISO: now
        }
    };
}

// ── Read / Write ──────────────────────────────────────────────────────────────
function readData() {
    try {
        if (!fs.existsSync(DATA_FILE)) return getDefaults();
        return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
    } catch {
        return getDefaults();
    }
}

function writeData(data) {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ── Initialize on startup ─────────────────────────────────────────────────────
function initStore() {
    if (!fs.existsSync(DATA_FILE)) {
        writeData(getDefaults());
        console.log('✅ Initialized content.json with default data');
        return;
    }
    // Back-fill gallery/results for existing content.json that was created before images were seeded
    const data = readData();
    const def = getDefaults();
    let changed = false;
    if (!data.gallery || data.gallery.length === 0) {
        data.gallery = def.gallery;
        changed = true;
        console.log('✅ Back-filled gallery images into content.json');
    }
    if (!data.results || data.results.length === 0) {
        data.results = def.results;
        changed = true;
        console.log('✅ Back-filled results images into content.json');
    }
    if (!data.galleryStats || data.galleryStats.length === 0) { data.galleryStats = def.galleryStats; changed = true; }
    if (!data.doctors) { data.doctors = def.doctors; changed = true; }
    if (!data.services || data.services.length === 0) { data.services = def.services; changed = true; }

    // Merge default testimonials: add any default that is missing (by id), keep user-added ones
    if (!data.testimonials) data.testimonials = [];
    const existingTestIds = new Set(data.testimonials.map(t => t.id));
    const missingDefaults = def.testimonials.filter(t => !existingTestIds.has(t.id));
    if (missingDefaults.length > 0) {
        data.testimonials = [...missingDefaults, ...data.testimonials];
        changed = true;
        console.log(`✅ Back-filled ${missingDefaults.length} default testimonials into content.json`);
    }

    if (changed) writeData(data);
}

module.exports = { readData, writeData, initStore };
