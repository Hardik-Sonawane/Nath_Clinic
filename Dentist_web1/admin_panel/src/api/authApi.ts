import type { AdminUser, AdminUserWithPassword } from "../types/auth";
import { baseUsers } from "../config/users";
import { safeJsonParse } from "../lib/storage";

const USERS_OVERRIDE_KEY = "dentist_admin_users_override_v1";

type UsersOverride = Record<
  string,
  {
    password?: string;
  }
>;

function loadOverrides(): UsersOverride {
  return safeJsonParse<UsersOverride>(localStorage.getItem(USERS_OVERRIDE_KEY)) ?? {};
}

function saveOverrides(value: UsersOverride) {
  localStorage.setItem(USERS_OVERRIDE_KEY, JSON.stringify(value));
}

export function listUsers(): AdminUser[] {
  return getUsers().map(({ password: _pw, ...user }) => user);
}

export function getUsers(): AdminUserWithPassword[] {
  const overrides = loadOverrides();
  return baseUsers.map((u) => ({
    ...u,
    password: overrides[u.id]?.password ?? u.password
  }));
}

export function login(mobileNumber: string, password: string): AdminUser | null {
  const user = getUsers().find((u) => u.mobileNumber === mobileNumber);
  if (!user) return null;
  if (user.password !== password) return null;
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _pw, ...safeUser } = user;
  return safeUser;
}

// "Signup" here means: set/change password for one of the fixed 5 accounts.
export function signupSetPassword(
  mobileNumber: string,
  newPassword: string
): { ok: true } | { ok: false; error: string } {
  const user = baseUsers.find((u) => u.mobileNumber === mobileNumber);
  if (!user) return { ok: false, error: "Mobile number is not registered." };
  if (newPassword.trim().length < 4) {
    return { ok: false, error: "Password must be at least 4 characters." };
  }
  const overrides = loadOverrides();
  overrides[user.id] = { ...(overrides[user.id] ?? {}), password: newPassword };
  saveOverrides(overrides);
  return { ok: true };
}

