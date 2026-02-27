import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi, clearToken, getToken, setToken } from "../api/backendApi";
import type { AdminUser } from "../types/auth";

type AuthState =
  | { status: "loading"; user: null }
  | { status: "authenticated"; user: AdminUser }
  | { status: "anonymous"; user: null };

type AuthContextValue = {
  state: AuthState;
  login: (mobile: string, password: string) => Promise<{ ok: true } | { ok: false; error: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const USER_KEY = "ndc_admin_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: "loading", user: null });

  // On startup: restore session from localStorage if token still valid
  useEffect(() => {
    const token = getToken();
    const savedUser = localStorage.getItem(USER_KEY);
    if (token && savedUser) {
      try {
        const user = JSON.parse(savedUser) as AdminUser;
        setState({ status: "authenticated", user });
        // Verify token with backend silently
        authApi.me().catch(() => {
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

  const value = useMemo<AuthContextValue>(() => {
    return {
      state,

      login: async (mobile, password) => {
        try {
          const res = await authApi.login(mobile.trim(), password);
          setToken(res.token);
          const user: AdminUser = {
            id: res.user.id,
            mobile: res.user.mobile,
            name: res.user.name,
            role: res.user.role as AdminUser["role"]
          };
          localStorage.setItem(USER_KEY, JSON.stringify(user));
          setState({ status: "authenticated", user });
          return { ok: true };
        } catch (err) {
          return { ok: false, error: (err as Error).message || "Login failed" };
        }
      },

      logout: () => {
        clearToken();
        localStorage.removeItem(USER_KEY);
        setState({ status: "anonymous", user: null });
      }
    };
  }, [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
