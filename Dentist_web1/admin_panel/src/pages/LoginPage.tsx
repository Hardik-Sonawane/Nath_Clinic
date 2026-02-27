import React, { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

const ROLE_LABELS: Record<string, string> = {
  DEVELOPER: "Developer", MAIN_DOCTOR: "Main Doctor",
  SECOND_DOCTOR: "Second Doctor", RECEPTIONIST: "Receptionist", EXTRA: "Extra Staff"
};
const ROLE_COLORS: Record<string, string> = {
  DEVELOPER: "#00B4D8", MAIN_DOCTOR: "#68D391",
  SECOND_DOCTOR: "#90CDF4", RECEPTIONIST: "#FBD38D", EXTRA: "#B794F4"
};
const KNOWN_MOBILES: Record<string, string> = {
  "8208465312": "DEVELOPER", "9000000001": "MAIN_DOCTOR",
  "9000000002": "SECOND_DOCTOR", "9000000003": "RECEPTIONIST", "9000000004": "EXTRA"
};

const PARTICLES: React.CSSProperties[] = [
  { width: 8, height: 8, left: "12%", top: "20%", animation: "floatUp 6s ease-in-out infinite" },
  { width: 5, height: 5, left: "82%", top: "15%", animation: "floatUp 8s ease-in-out 1s infinite" },
  { width: 10, height: 10, left: "30%", top: "75%", animation: "floatUp 7s ease-in-out 2s infinite" },
  { width: 6, height: 6, left: "65%", top: "60%", animation: "floatUp 9s ease-in-out 0.5s infinite" },
  { width: 4, height: 4, left: "50%", top: "35%", animation: "floatUp 5s ease-in-out 3s infinite" },
  { width: 7, height: 7, left: "90%", top: "80%", animation: "floatUp 10s ease-in-out 1.5s infinite" },
  { width: 5, height: 5, left: "8%", top: "65%", animation: "floatUp 7.5s ease-in-out 2.5s infinite" },
  { width: 9, height: 9, left: "45%", top: "88%", animation: "floatUp 6.5s ease-in-out 0.8s infinite" }
];

export const LoginPage = () => {
  const { state, login } = useAuth();
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const detectedRole = useMemo(() => KNOWN_MOBILES[mobile.trim()] ?? null, [mobile]);

  if (state.status === "authenticated") return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mobile.trim().length < 10) { setError("Please enter a valid 10-digit mobile number."); return; }
    if (password.trim().length < 4) { setError("Password must be at least 4 characters."); return; }

    setSubmitting(true);
    try {
      const res = await login(mobile, password);
      if (!res.ok) setError(res.error);
    } catch {
      setError("Cannot connect to server. Please make sure the backend is running on port 5000.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={pageStyle}>
      {/* Animated background particles */}
      <div style={particleContainer} aria-hidden>
        {PARTICLES.map((p, i) => <div key={i} style={{ ...particleBase, ...p }} />)}
      </div>

      {/* Glowing orbs */}
      <div style={orb1} aria-hidden />
      <div style={orb2} aria-hidden />

      {/* Card */}
      <div style={cardStyle} className="anim-scaleIn">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
          <div style={toothIcon}>🦷</div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: 900, margin: "0.5rem 0 0.25rem", letterSpacing: "-0.02em" }}>
            Admin Sign In
          </h1>
          <p style={{ color: theme.colors.muted, fontSize: "0.88rem", margin: 0 }}>
            Nath Dental Care — Admin Portal
          </p>
        </div>

        {/* Role badge (detected from mobile) */}
        {detectedRole && (
          <div style={roleBadgeStyle(ROLE_COLORS[detectedRole] ?? "#00B4D8")} className="anim-fadeIn">
            <span style={{ fontSize: 12 }}>●</span>
            {ROLE_LABELS[detectedRole] ?? detectedRole}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.9rem" }}>
          {/* Mobile */}
          <label style={labelStyle}>
            <span style={labelText}>Mobile Number</span>
            <div style={inputWrap}>
              <span style={inputIcon}>📱</span>
              <input
                value={mobile} onChange={(e) => setMobile(e.target.value)}
                inputMode="numeric" placeholder="e.g. 8208465312"
                style={inputFieldStyle} autoComplete="username"
              />
            </div>
          </label>

          {/* Password */}
          <label style={labelStyle}>
            <span style={labelText}>Password</span>
            <div style={inputWrap}>
              <span style={inputIcon}>🔒</span>
              <input
                value={password} onChange={(e) => setPassword(e.target.value)}
                type={showPass ? "text" : "password"} placeholder="Your password"
                style={{ ...inputFieldStyle, paddingRight: "2.5rem" }} autoComplete="current-password"
              />
              <button type="button" onClick={() => setShowPass((v) => !v)} style={eyeBtn}
                tabIndex={-1} aria-label="Toggle password visibility">
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </label>

          {/* Backend status notice */}
          <div style={noticeStyle}>
            💡 Make sure <strong>backend</strong> is running: <code>cd backend && npm run dev</code>
          </div>

          {/* Error */}
          {error && <div style={alertStyle} className="anim-fadeIn">⚠️ {error}</div>}

          {/* Submit */}
          <button type="submit" style={{ ...submitBtn, opacity: submitting ? 0.7 : 1 }} disabled={submitting}>
            {submitting ? "Signing in…" : "Sign In →"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "0.75rem", color: theme.colors.muted, marginTop: "1.25rem" }}>
          Only the 5 registered admin accounts can access this portal.
        </p>
      </div>
    </div>
  );
};

/* ── Styles ─────────────────────────────────────────────── */
const pageStyle: React.CSSProperties = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: theme.colors.background, position: "relative", overflow: "hidden" };
const particleContainer: React.CSSProperties = { position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 };
const particleBase: React.CSSProperties = { position: "absolute", borderRadius: "50%", background: "rgba(0,180,216,0.18)", filter: "blur(1px)" };
const orb1: React.CSSProperties = { position: "absolute", top: "-120px", left: "-120px", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(2,62,138,0.45) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 };
const orb2: React.CSSProperties = { position: "absolute", bottom: "-100px", right: "-80px", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,180,216,0.30) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 };
const cardStyle: React.CSSProperties = { position: "relative", zIndex: 1, width: "100%", maxWidth: 440, padding: "2.25rem 2rem", borderRadius: 20, background: "linear-gradient(145deg, rgba(7,17,31,0.95), rgba(2,62,138,0.18))", boxShadow: "0 24px 60px rgba(2,62,138,0.35), 0 0 0 1px rgba(202,240,248,0.18)", backdropFilter: "blur(16px)", color: theme.colors.text };
const toothIcon: React.CSSProperties = { fontSize: "2.5rem", display: "inline-block", filter: "drop-shadow(0 0 10px rgba(0,180,216,0.6))", animation: "floatUp 4s ease-in-out infinite" };
const roleBadgeStyle = (color: string): React.CSSProperties => ({ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.3rem 0.75rem", borderRadius: 999, background: `${color}22`, border: `1px solid ${color}55`, color, fontWeight: 700, fontSize: "0.8rem", marginBottom: "1rem" });
const labelStyle: React.CSSProperties = { display: "grid", gap: "0.3rem" };
const labelText: React.CSSProperties = { fontSize: "0.8rem", color: theme.colors.muted, fontWeight: 600 };
const inputWrap: React.CSSProperties = { position: "relative", display: "flex", alignItems: "center" };
const inputIcon: React.CSSProperties = { position: "absolute", left: "0.85rem", fontSize: "0.95rem", pointerEvents: "none", userSelect: "none" };
const inputFieldStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 0.85rem 0.75rem 2.5rem", borderRadius: 12, border: "1px solid rgba(202,240,248,0.18)", background: "rgba(255,255,255,0.04)", color: theme.colors.text, outline: "none", fontSize: "0.95rem" };
const eyeBtn: React.CSSProperties = { position: "absolute", right: "0.6rem", background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem", padding: "0.3rem" };
const noticeStyle: React.CSSProperties = { padding: "0.55rem 0.85rem", borderRadius: 10, fontSize: "0.78rem", background: "rgba(0,180,216,0.08)", border: "1px solid rgba(0,180,216,0.2)", color: theme.colors.muted };
const alertStyle: React.CSSProperties = { padding: "0.65rem 0.9rem", borderRadius: 10, fontSize: "0.85rem", fontWeight: 500, background: "rgba(229,62,62,0.14)", border: "1px solid rgba(229,62,62,0.30)", color: "#fc8181" };
const submitBtn: React.CSSProperties = { marginTop: "0.25rem", width: "100%", padding: "0.9rem 1rem", borderRadius: 999, background: theme.colors.gradientMain, color: "#fff", fontWeight: 800, fontSize: "1rem", border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(0,119,182,0.45)", transition: "opacity 0.2s, transform 0.15s" };
