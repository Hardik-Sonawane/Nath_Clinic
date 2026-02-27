export type Id = string;

export type AppointmentStatus = "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

export interface Appointment {
  id: Id;
  patientName: string;
  mobileNumber: string;
  email?: string;
  dateISO: string;       // YYYY-MM-DD
  time: string;          // HH:mm or "9:00 AM" etc.
  service: string;
  status: AppointmentStatus;
  notes?: string;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface GalleryItem {
  id: Id;
  title: string;
  imageUrl: string;
  altText: string;
  createdAtISO: string;
  updatedAtISO: string;
}

/** One of the 4 stat boxes below the Gallery heading (and in About section) */
export interface GalleryStat {
  id: Id;
  icon: string;          // emoji: "👥", "😁", "🏆", "⭐"
  value: string;         // e.g. "14,000+"
  label: string;         // e.g. "Patients Served"
  desc: string;          // e.g. "Across Nath Dental Care"
  order: number;
}

export interface Offer {
  id: Id;
  badge: string;
  title: string;
  desc: string;
  active: boolean;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface ContactInfo {
  clinicName: string;
  address: string;
  phonePrimary: string;
  phoneSecondary?: string;
  email?: string;
  googleMapsUrl?: string;
  openingHours?: string;
  updatedAtISO: string;
}

export interface FaqItem {
  id: Id;
  question: string;
  answer: string;
  order: number;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface ResultItem {
  id: Id;
  title: string;
  desc: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface Service {
  id: Id;
  title: string;
  desc: string;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface BookingFormConfig {
  services: string[];
  timeSlots: string[];
  unavailableSlots: string[];
  updatedAtISO: string;
}

/** A patient testimonial / review */
export interface Testimonial {
  id: Id;
  name: string;        // patient name
  role?: string;       // e.g. "Software Engineer"
  initials: string;    // e.g. "PP" for avatar circle
  rating: number;      // 1-5
  text: string;        // review body
  approved: boolean;   // false = pending, not shown on website
  createdAtISO: string;
  updatedAtISO: string;
}

/** A doctor / team member card in the About Us section */
export interface Doctor {
  id: Id;
  name: string;         // e.g. "Dr. Mukund Sonawane"
  role: string;         // e.g. "Chief Dentist & Dental Surgeon"
  initials: string;     // e.g. "MS" — shown in avatar circle
  photoUrl?: string;    // optional photo (base64 or URL)
  order: number;
  createdAtISO: string;
  updatedAtISO: string;
}

export interface WebsiteContent {
  appointments: Appointment[];
  gallery: GalleryItem[];
  galleryStats: GalleryStat[];
  offers: Offer[];
  contact: ContactInfo;
  faq: FaqItem[];
  results: ResultItem[];
  services: Service[];
  bookingFormConfig: BookingFormConfig;
  doctors: Doctor[];
  testimonials: Testimonial[];
}
