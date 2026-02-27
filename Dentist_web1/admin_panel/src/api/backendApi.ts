/**
 * Backend API client for the Admin Panel.
 * All requests go to http://localhost:5000/api/...
 * JWT token is stored in localStorage and sent with every request.
 */

export const BASE_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:5001") + "/api";

// ── Token management ─────────────────────────────────────────────────────────
const TOKEN_KEY = "ndc_admin_token";
export const getToken = () => localStorage.getItem(TOKEN_KEY) || "";
export const setToken = (token: string) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

// ── HTTP helpers ─────────────────────────────────────────────────────────────
type Method = "GET" | "POST" | "PATCH" | "DELETE";

async function request<T = unknown>(method: Method, path: string, body?: unknown): Promise<T> {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Request failed" }));
        throw new Error((err as { error?: string }).error || `HTTP ${res.status}`);
    }
    return res.json() as Promise<T>;
}

const api = {
    get: <T>(path: string) => request<T>("GET", path),
    post: <T>(path: string, body: unknown) => request<T>("POST", path, body),
    patch: <T>(path: string, body: unknown) => request<T>("PATCH", path, body),
    delete: <T>(path: string) => request<T>("DELETE", path)
};

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
    login: (mobile: string, password: string) =>
        api.post<{ token: string; user: { id: string; mobile: string; name: string; role: string } }>("/auth/login", { mobile, password }),
    me: () =>
        api.get<{ user: { id: string; mobile: string; name: string; role: string } }>("/auth/me")
};

// ── Gallery ───────────────────────────────────────────────────────────────────
export const galleryApi = {
    list: () => api.get<GalleryItem[]>("/gallery"),
    add: (b: Omit<GalleryItem, "id" | "createdAtISO" | "updatedAtISO">) => api.post<GalleryItem>("/gallery", b),
    update: (id: string, patch: Partial<GalleryItem>) => api.patch<GalleryItem>(`/gallery/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/gallery/${id}`)
};

// ── Gallery Stats ─────────────────────────────────────────────────────────────
export const statsApi = {
    list: () => api.get<GalleryStat[]>("/stats"),
    add: (b: Omit<GalleryStat, "id" | "order">) => api.post<GalleryStat>("/stats", b),
    update: (id: string, patch: Partial<GalleryStat>) => api.patch<GalleryStat>(`/stats/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/stats/${id}`)
};

// ── Results ───────────────────────────────────────────────────────────────────
export const resultsApi = {
    list: () => api.get<ResultItem[]>("/results"),
    add: (b: Omit<ResultItem, "id" | "createdAtISO" | "updatedAtISO">) => api.post<ResultItem>("/results", b),
    update: (id: string, patch: Partial<ResultItem>) => api.patch<ResultItem>(`/results/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/results/${id}`)
};

// ── Offers ────────────────────────────────────────────────────────────────────
export const offersApi = {
    list: (all = true) => api.get<Offer[]>(`/offers${all ? "?all=true" : ""}`),
    add: (b: Omit<Offer, "id" | "createdAtISO" | "updatedAtISO">) => api.post<Offer>("/offers", b),
    update: (id: string, patch: Partial<Offer>) => api.patch<Offer>(`/offers/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/offers/${id}`)
};

// ── Contact ───────────────────────────────────────────────────────────────────
export const contactApi = {
    get: () => api.get<ContactInfo>("/contact"),
    update: (patch: Partial<ContactInfo>) => api.patch<ContactInfo>("/contact", patch)
};

// ── FAQ ───────────────────────────────────────────────────────────────────────
export const faqApi = {
    list: () => api.get<FaqItem[]>("/faq"),
    add: (b: Omit<FaqItem, "id" | "order" | "createdAtISO" | "updatedAtISO">) => api.post<FaqItem>("/faq", b),
    update: (id: string, patch: Partial<FaqItem>) => api.patch<FaqItem>(`/faq/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/faq/${id}`)
};

// ── Services ──────────────────────────────────────────────────────────────────
export const servicesApi = {
    list: () => api.get<Service[]>("/services"),
    add: (b: Omit<Service, "id" | "createdAtISO" | "updatedAtISO">) => api.post<Service>("/services", b),
    update: (id: string, patch: Partial<Service>) => api.patch<Service>(`/services/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/services/${id}`)
};

// ── Appointments ──────────────────────────────────────────────────────────────
export const appointmentsApi = {
    list: () => api.get<Appointment[]>("/appointments"),
    add: (b: Omit<Appointment, "id" | "createdAtISO" | "updatedAtISO">) => api.post<Appointment>("/appointments", b),
    update: (id: string, patch: Partial<Appointment>) => api.patch<Appointment>(`/appointments/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/appointments/${id}`)
};

// ── Doctors ───────────────────────────────────────────────────────────────────
export const doctorsApi = {
    list: () => api.get<Doctor[]>("/doctors"),
    add: (b: Omit<Doctor, "id" | "order" | "createdAtISO" | "updatedAtISO">) => api.post<Doctor>("/doctors", b),
    update: (id: string, patch: Partial<Doctor>) => api.patch<Doctor>(`/doctors/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/doctors/${id}`)
};

// ── Testimonials ─────────────────────────────────────────────────────────────
export const testimonialsApi = {
    listAll: () => api.get<Testimonial[]>("/testimonials/all"),
    add: (b: Omit<Testimonial, "id" | "createdAtISO" | "updatedAtISO">) => api.post<Testimonial>("/testimonials", b),
    update: (id: string, patch: Partial<Testimonial>) => api.patch<Testimonial>(`/testimonials/${id}`, patch),
    remove: (id: string) => api.delete<{ ok: boolean }>(`/testimonials/${id}`)
};

// ── Booking Config ────────────────────────────────────────────────────────────
export const bookingConfigApi = {
    get: () => api.get<BookingFormConfig>("/booking-config"),
    update: (patch: Partial<BookingFormConfig>) => api.patch<BookingFormConfig>("/booking-config", patch)
};

// ── Type re-exports (imported from types/content.ts) ─────────────────────────
import type {
    Appointment,
    BookingFormConfig,
    ContactInfo,
    Doctor,
    FaqItem,
    GalleryItem, GalleryStat,
    Offer,
    ResultItem,
    Service,
    Testimonial
} from "../types/content";

