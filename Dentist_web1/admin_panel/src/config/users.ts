import type { AdminUserWithPassword } from "../types/auth";

// 5 fixed accounts – only these can log in.
export const baseUsers: AdminUserWithPassword[] = [
  {
    id: "developer",
    name: "Developer",
    role: "DEVELOPER",
    mobileNumber: "8208465312",
    password: "admin@1430"
  },
  {
    id: "main_doctor",
    name: "Dr. Nath (Main)",
    role: "MAIN_DOCTOR",
    mobileNumber: "9000000001",
    password: ""          // will be set via sign-up flow
  },
  {
    id: "second_doctor",
    name: "Dr. Nath (Second)",
    role: "SECOND_DOCTOR",
    mobileNumber: "9000000002",
    password: ""
  },
  {
    id: "receptionist",
    name: "Receptionist",
    role: "RECEPTIONIST",
    mobileNumber: "9000000003",
    password: ""
  },
  {
    id: "extra",
    name: "Extra Staff",
    role: "EXTRA",
    mobileNumber: "9000000004",
    password: ""
  }
];
