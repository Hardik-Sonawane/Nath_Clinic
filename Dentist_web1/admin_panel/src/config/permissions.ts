import type { Role } from "../types/auth";

export type SectionKey =
  | "dashboard"
  | "appointments"
  | "gallery"
  | "offers"
  | "getInTouch"
  | "results"
  | "services"
  | "about"
  | "testimonials";

type PermissionMap = Record<Role, Record<SectionKey, boolean>>;

export const permissions: PermissionMap = {
  MAIN_DOCTOR: {
    dashboard: true, appointments: true, gallery: true,
    offers: true, getInTouch: true, results: true, services: true, about: true, testimonials: true
  },
  SECOND_DOCTOR: {
    dashboard: true, appointments: true, gallery: true,
    offers: false, getInTouch: true, results: true, services: true, about: true, testimonials: true
  },
  RECEPTIONIST: {
    dashboard: true, appointments: false, gallery: true,
    offers: true, getInTouch: false, results: true, services: false, about: false, testimonials: true
  },
  DEVELOPER: {
    dashboard: true, appointments: true, gallery: true,
    offers: true, getInTouch: true, results: true, services: true, about: true, testimonials: true
  },
  EXTRA: {
    dashboard: true, appointments: false, gallery: true,
    offers: true, getInTouch: false, results: true, services: false, about: false, testimonials: false
  }
};

export function canAccess(role: Role, section: SectionKey): boolean {
  return Boolean(permissions[role]?.[section]);
}
