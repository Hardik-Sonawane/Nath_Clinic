import type { ReactNode } from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  appointmentsApi,
  bookingConfigApi,
  contactApi,
  doctorsApi,
  faqApi,
  galleryApi,
  offersApi,
  resultsApi,
  servicesApi,
  statsApi,
  testimonialsApi
} from "../api/backendApi";
import type {
  Appointment, BookingFormConfig, ContactInfo, Doctor, FaqItem,
  GalleryItem, GalleryStat, Offer, ResultItem, Service, Testimonial, WebsiteContent
} from "../types/content";

// Default content shown while loading or if backend is unreachable
const LOADING_DEFAULTS: WebsiteContent = {
  appointments: [], gallery: [],
  galleryStats: [
    { id: "s1", icon: "👥", value: "14,000+", label: "Patients Served", desc: "Across Nath Dental Care", order: 0 },
    { id: "s2", icon: "😁", value: "98%", label: "Success Rate", desc: "Across all procedures", order: 1 },
    { id: "s3", icon: "🏆", value: "5+", label: "Years of Experience", desc: "Caring for Shevgaon smiles", order: 2 },
    { id: "s4", icon: "⭐", value: "4.8/5", label: "Average Rating", desc: "Based on patient feedback", order: 3 }
  ],
  offers: [], contact: { clinicName: "", address: "", phonePrimary: "", updatedAtISO: "" },
  faq: [], results: [], services: [], doctors: [], testimonials: [],
  bookingFormConfig: { services: [], timeSlots: [], unavailableSlots: [], updatedAtISO: "" }
};

type ContentContextValue = {
  content: WebsiteContent;
  loading: boolean;
  error: string | null;
  reload: () => void;

  addGalleryItem: (input: Omit<GalleryItem, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateGalleryItem: (id: string, patch: Partial<GalleryItem>) => Promise<void>;
  removeGalleryItem: (id: string) => Promise<void>;

  addGalleryStat: (input: Omit<GalleryStat, "id" | "order">) => Promise<void>;
  updateGalleryStat: (id: string, patch: Partial<GalleryStat>) => Promise<void>;
  removeGalleryStat: (id: string) => Promise<void>;

  addOffer: (input: Omit<Offer, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateOffer: (id: string, patch: Partial<Offer>) => Promise<void>;
  removeOffer: (id: string) => Promise<void>;

  updateContact: (patch: Partial<ContactInfo>) => Promise<void>;

  addFaq: (input: Omit<FaqItem, "id" | "order" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateFaq: (id: string, patch: Partial<FaqItem>) => Promise<void>;
  removeFaq: (id: string) => Promise<void>;

  addResult: (input: Omit<ResultItem, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateResult: (id: string, patch: Partial<ResultItem>) => Promise<void>;
  removeResult: (id: string) => Promise<void>;

  addService: (input: Omit<Service, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateService: (id: string, patch: Partial<Service>) => Promise<void>;
  removeService: (id: string) => Promise<void>;

  addAppointment: (input: Omit<Appointment, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateAppointment: (id: string, patch: Partial<Appointment>) => Promise<void>;
  removeAppointment: (id: string) => Promise<void>;

  addDoctor: (input: Omit<Doctor, "id" | "order" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateDoctor: (id: string, patch: Partial<Doctor>) => Promise<void>;
  removeDoctor: (id: string) => Promise<void>;

  addTestimonial: (input: Omit<Testimonial, "id" | "createdAtISO" | "updatedAtISO">) => Promise<void>;
  updateTestimonial: (id: string, patch: Partial<Testimonial>) => Promise<void>;
  removeTestimonial: (id: string) => Promise<void>;

  updateBookingFormConfig: (patch: Partial<BookingFormConfig>) => Promise<void>;
};

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<WebsiteContent>(LOADING_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const [gallery, galleryStats, results, offers, contact, faq, services, appointments, doctors, bookingFormConfig, testimonials] =
        await Promise.all([
          galleryApi.list(), statsApi.list(), resultsApi.list(), offersApi.list(),
          contactApi.get(), faqApi.list(), servicesApi.list(), appointmentsApi.list(),
          doctorsApi.list(), bookingConfigApi.get(), testimonialsApi.listAll()
        ]);
      setContent({ gallery, galleryStats, results, offers, contact, faq, services, appointments, doctors, bookingFormConfig, testimonials });
    } catch (err) {
      setError("⚠️ Cannot connect to backend (port 5000). Make sure the backend server is running.");
      console.error("Backend load error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  // Helper: optimistic update then reload
  const optimistic = <T,>(fn: () => Promise<T>) => async () => { await fn(); await loadAll(); };

  const value = useMemo<ContentContextValue>(() => ({
    content, loading, error, reload: loadAll,

    addGalleryItem: (b) => galleryApi.add(b).then(loadAll),
    updateGalleryItem: (id, p) => galleryApi.update(id, p).then(loadAll),
    removeGalleryItem: (id) => galleryApi.remove(id).then(loadAll),

    addGalleryStat: (b) => statsApi.add(b).then(loadAll),
    updateGalleryStat: (id, p) => statsApi.update(id, p).then(loadAll),
    removeGalleryStat: (id) => statsApi.remove(id).then(loadAll),

    addOffer: (b) => offersApi.add(b).then(loadAll),
    updateOffer: (id, p) => offersApi.update(id, p).then(loadAll),
    removeOffer: (id) => offersApi.remove(id).then(loadAll),

    updateContact: (p) => contactApi.update(p).then(loadAll),

    addFaq: (b) => faqApi.add(b).then(loadAll),
    updateFaq: (id, p) => faqApi.update(id, p).then(loadAll),
    removeFaq: (id) => faqApi.remove(id).then(loadAll),

    addResult: (b) => resultsApi.add(b).then(loadAll),
    updateResult: (id, p) => resultsApi.update(id, p).then(loadAll),
    removeResult: (id) => resultsApi.remove(id).then(loadAll),

    addService: (b) => servicesApi.add(b).then(loadAll),
    updateService: (id, p) => servicesApi.update(id, p).then(loadAll),
    removeService: (id) => servicesApi.remove(id).then(loadAll),

    addAppointment: (b) => appointmentsApi.add(b).then(loadAll),
    updateAppointment: (id, p) => appointmentsApi.update(id, p).then(loadAll),
    removeAppointment: (id) => appointmentsApi.remove(id).then(loadAll),

    addDoctor: (b) => doctorsApi.add(b).then(loadAll),
    updateDoctor: (id, p) => doctorsApi.update(id, p).then(loadAll),
    removeDoctor: (id) => doctorsApi.remove(id).then(loadAll),

    addTestimonial: (b) => testimonialsApi.add(b).then(loadAll),
    updateTestimonial: (id, p) => testimonialsApi.update(id, p).then(loadAll),
    removeTestimonial: (id) => testimonialsApi.remove(id).then(loadAll),

    updateBookingFormConfig: (p) => bookingConfigApi.update(p).then(loadAll),
  }), [content, loading, error, loadAll, optimistic]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}
