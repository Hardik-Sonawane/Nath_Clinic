import { safeJsonParse } from "../lib/storage";
import type { WebsiteContent } from "../types/content";
import { syncToFrontend } from "./syncApi";

const CONTENT_KEY = "dentist_admin_content_v1";

export function loadContent(): WebsiteContent {
  const saved = safeJsonParse<WebsiteContent>(localStorage.getItem(CONTENT_KEY));
  if (saved) {
    const def = defaultContent();
    // Back-fill any missing fields for old localStorage saves
    if (!saved.faq) saved.faq = def.faq;
    if (!saved.bookingFormConfig) saved.bookingFormConfig = def.bookingFormConfig;
    if (!saved.results) saved.results = [];
    if (!saved.services) saved.services = [];
    if (!saved.galleryStats) saved.galleryStats = def.galleryStats;
    if (!saved.doctors) saved.doctors = def.doctors;
    return saved;
  }
  return defaultContent();
}

export function saveContent(content: WebsiteContent) {
  localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  // Sync to Next.js frontend so Gallery / About / Results on the website update live
  syncToFrontend(content);
}

function defaultContent(): WebsiteContent {
  const now = new Date().toISOString();
  return {
    appointments: [],
    gallery: [
      {
        id: "gallery_1",
        title: "Clinic Poster",
        imageUrl: "/assets/gallery/poster.jpeg",
        altText: "Nath Dental Care – Clinic Poster",
        createdAtISO: now,
        updatedAtISO: now
      }
    ],
    galleryStats: [
      { id: "stat_1", icon: "👥", value: "14,000+", label: "Patients Served", desc: "Across Nath Dental Care", order: 0 },
      { id: "stat_2", icon: "😁", value: "98%", label: "Success Rate", desc: "Across all procedures", order: 1 },
      { id: "stat_3", icon: "🏆", value: "5+", label: "Years of Experience", desc: "Caring for Shevgaon smiles", order: 2 },
      { id: "stat_4", icon: "⭐", value: "4.8/5", label: "Average Rating", desc: "Based on patient feedback", order: 3 }
    ],
    offers: [
      {
        id: "offer_1",
        badge: "30% OFF",
        title: "First Visit Special",
        desc: "New patients get 30% off on their first consultation and cleaning session. Valid for this month only!",
        active: true,
        createdAtISO: now,
        updatedAtISO: now
      }
    ],
    contact: {
      clinicName: "Nath Dental Care",
      address: "Paithan Road, Shevgaon",
      phonePrimary: "9000000000",
      phoneSecondary: "",
      email: "",
      googleMapsUrl: "",
      openingHours: "Mon – Sat: 9 AM – 7 PM",
      updatedAtISO: now
    },
    faq: [
      { id: "faq_1", question: "How do I book an appointment?", answer: "You can book an appointment online through our website's 'Book Appointment' section or call us directly.", order: 0, createdAtISO: now, updatedAtISO: now },
      { id: "faq_2", question: "Do you accept walk-ins?", answer: "Yes, we accept walk-ins, but pre-booked appointments are given priority to minimise waiting time.", order: 1, createdAtISO: now, updatedAtISO: now },
      { id: "faq_3", question: "Is teeth whitening safe?", answer: "Absolutely. Our professional teeth-whitening procedures are completely safe and supervised by our expert dentists.", order: 2, createdAtISO: now, updatedAtISO: now }
    ],
    results: [],
    services: [],
    doctors: [
      {
        id: "doctor_1",
        name: "Dr. Mukund Sonawane",
        role: "Chief Dentist & Dental Surgeon",
        initials: "MS",
        photoUrl: "",
        order: 0,
        createdAtISO: now,
        updatedAtISO: now
      }
    ],
    bookingFormConfig: {
      services: ["Teeth Cleaning", "Teeth Whitening", "Dental Implants", "Orthodontics", "Root Canal", "Cosmetic Dentistry"],
      timeSlots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"],
      unavailableSlots: ["10:00 AM", "12:00 PM", "3:00 PM"],
      updatedAtISO: now
    }
  };
}
