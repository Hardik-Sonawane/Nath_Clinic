export type Role =
  | "MAIN_DOCTOR"
  | "SECOND_DOCTOR"
  | "RECEPTIONIST"
  | "DEVELOPER"
  | "EXTRA";

export interface AdminUser {
  id: string;
  name: string;
  role: Role;
  mobile: string;   // was mobileNumber — updated to match backend response
}
