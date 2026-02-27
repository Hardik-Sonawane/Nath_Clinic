import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { BASE_URL, clearToken, getToken, setToken } from "../api/backendApi";
import type { AdminUser } from "../types/auth";

type AuthState =
  | { status: "loading"; user: null }
  | { status: "authenticated"; user: AdminUser }
  | { status: "anonymous"; user: null };

type AuthContextValue = {
  state: AuthState;
  /** Step 1: verify email + password → trigger OTP email. */
  requestOtp: (email: string, password: string) => Promise<{ ok: true; devMode?: boolean; maskedEmail?: string } | { ok: false; error: string }>;
  /** Step 2: verify OTP → set JWT + user session. */
  verifyOtpAndLogin: (email: string, otp: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const USER_KEY = "ndc_admin_user";

const API_BASE = BASE_URL.replace("/api", "");

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: "loading", user: null });

  useEffect(() => {
    const token = getToken();
    const savedUser = localStorage.getItem(USER_KEY);
    if (token && savedUser) {
      try {
        const user = JSON.parse(savedUser) as AdminUser;
        setState({ status: "authenticated", user });
        fetch(`${API_BASE}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
          .then(r => {
            if (!r.ok) {
              clearToken();
              localStorage.removeItem(USER_KEY);
              setState({ status: "anonymous", user: null });
            }
          })
          .catch(() => {
            clearToken();
            localStorage.removeItem(USER_KEY);
            setState({ status: "anonymous", user: null });
          });
      } catch {
        setState({ status: "anonymous", user: null });
      }
    } else {
      setState({ status: "anonymous", user: null });
    }
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    state,

    requestOtp: async (email, password) => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/request-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data.error || "Failed to send OTP" };
        return { ok: true, devMode: data.devMode, maskedEmail: data.maskedEmail };
      } catch {
        return { ok: false, error: "Cannot connect to server. Please check your connection." };
      }
    },

    verifyOtpAndLogin: async (email, otp) => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/verify-otp`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), otp: otp.trim() }),
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data.error || "Invalid OTP" };

        setToken(data.token);
        const user: AdminUser = {
          id: data.user.id,
          mobile: data.user.email,   // reuse mobile field for email
          name: data.user.name,
          role: data.user.role as AdminUser["role"],
        };
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        setState({ status: "authenticated", user });
        return { ok: true };
      } catch {
        return { ok: false, error: "Cannot connect to server. Please check your connection." };
      }
    },

    logout: () => {
      clearToken();
      localStorage.removeItem(USER_KEY);
      setState({ status: "anonymous", user: null });
    },
  }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
