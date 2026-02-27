import React, { useRef, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

const ROLE_LABELS: Record<string, string> = {
  DEVELOPER: "Developer",
  MAIN_DOCTOR: "Main Doctor",
};
const ROLE_COLORS: Record<string, string> = {
  DEVELOPER: "#00B4D8",
  MAIN_DOCTOR: "#68D391",
};
// Role auto-detected from known admin emails
const KNOWN_EMAILS: Record<string, string> = {}; // populated via env; shown after detection from backend

const PARTICLES: React.CSSProperties[] = [
  { width: 8, height: 8, left: "12%", top: "20%", animation: "floatUp 6s ease-in-out infinite" },
  { width: 5, height: 5, left: "82%", top: "15%", animation: "floatUp 8s ease-in-out 1s infinite" },
  { width: 10, height: 10, left: "30%", top: "75%", animation: "floatUp 7s ease-in-out 2s infinite" },
  { width: 6, height: 6, left: "65%", top: "60%", animation: "floatUp 9s ease-in-out 0.5s infinite" },
  { width: 4, height: 4, left: "50%", top: "35%", animation: "floatUp 5s ease-in-out 3s infinite" },
  { width: 7, height: 7, left: "90%", top: "80%", animation: "floatUp 10s ease-in-out 1.5s infinite" },
  { width: 5, height: 5, left: "8%", top: "65%", animation: "floatUp 7.5s ease-in-out 2.5s infinite" },
  { width: 9, height: 9, left: "45%", top: "88%", animation: "floatUp 6.5s ease-in-out 0.8s infinite" },
];

export const LoginPage = () => {
  const { state, requestOtp, verifyOtpAndLogin } = useAuth();

  // Step 1 — email + password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  // Step 2 — OTP
  const [step, setStep] = useState<1 | 2>(1);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [maskedEmail, setMaskedEmail] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const detectedRole = null; // role shown after successful login, not during email entry
  const otp = otpDigits.join("");

  if (state.status === "authenticated") return <Navigate to="/" replace />;

  // ── Step 1: Request OTP ───────────────────────────────────────────────────
  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    if (!email.trim().includes("@")) { setError("Please enter a valid email address."); return; }
    if (password.trim().length < 4) { setError("Password must be at least 4 characters."); return; }

    setSubmitting(true);
    const res = await requestOtp(email.trim(), password);
    setSubmitting(false);

    if (!res.ok) { setError(res.error); return; }

    // Move to OTP step
    setStep(2);
    setOtpDigits(["", "", "", "", "", ""]);
    setMaskedEmail(res.maskedEmail ?? email);
    if (res.devMode) {
      setInfo("⚙️ DEV MODE: Check backend console for the OTP.");
    } else {
      setInfo(`OTP sent to ${res.maskedEmail ?? email}. Check your inbox.`);
    }

    // Start 30-second resend cooldown
    setResendCooldown(30);
    const timer = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
    }, 1000);

    // Focus first OTP box
    setTimeout(() => otpRefs.current[0]?.focus(), 100);
  };

  // ── OTP digit input handler ───────────────────────────────────────────────
  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = digit;
    setOtpDigits(next);
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setOtpDigits(pasted.split(""));
      otpRefs.current[5]?.focus();
    }
  };

  // ── Step 2: Verify OTP ────────────────────────────────────────────────────
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (otp.length < 6) { setError("Please enter the complete 6-digit OTP."); return; }

    setSubmitting(true);
    const res = await verifyOtpAndLogin(email.trim(), otp);
    setSubmitting(false);

    if (!res.ok) setError(res.error);
  };

  // ── Go back to step 1 ─────────────────────────────────────────────────────
  const handleBack = () => {
    setStep(1);
    setOtpDigits(["", "", "", "", "", ""]);
    setError(null);
    setInfo(null);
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
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <div style={toothIcon}>🦷</div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 900, margin: "0.5rem 0 0.2rem", letterSpacing: "-0.02em" }}>
            Admin Sign In
          </h1>
          <p style={{ color: theme.colors.muted, fontSize: "0.85rem", margin: 0 }}>
            Nath Dental Care — Admin Portal
          </p>
        </div>

        {/* Step indicator */}
        <div style={stepIndicator}>
          <div style={stepDot(step >= 1)}>1</div>
          <div style={stepLine(step >= 2)} />
          <div style={stepDot(step >= 2)}>2</div>
        </div>
        <div style={stepLabels}>
          <span style={{ color: step === 1 ? "#00B4D8" : theme.colors.muted, fontSize: "0.7rem", fontWeight: step === 1 ? 700 : 400 }}>
            Password
          </span>
          <span style={{ color: step === 2 ? "#00B4D8" : theme.colors.muted, fontSize: "0.7rem", fontWeight: step === 2 ? 700 : 400, marginLeft: "auto" }}>
            OTP Verify
          </span>
        </div>

        {/* Role badge */}
        {detectedRole && (
          <div style={roleBadgeStyle(ROLE_COLORS[detectedRole] ?? "#00B4D8")} className="anim-fadeIn">
            <span style={{ fontSize: 12 }}>●</span>
            {ROLE_LABELS[detectedRole] ?? detectedRole}
          </div>
        )}

        {/* ── STEP 1 FORM ─────────────────────────────────────────────────── */}
        {step === 1 && (
          <form onSubmit={handleRequestOtp} style={{ display: "grid", gap: "0.85rem" }}>
            <label style={labelStyle}>
              <span style={labelText}>Admin Email Address</span>
              <div style={inputWrap}>
                <span style={inputIcon}>✉️</span>
                <input
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  type="email" placeholder="your-email@gmail.com"
                  style={inputFieldStyle} autoComplete="email"
                />
              </div>
            </label>

            <label style={labelStyle}>
              <span style={labelText}>Password</span>
              <div style={inputWrap}>
                <span style={inputIcon}>🔒</span>
                <input
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  type={showPass ? "text" : "password"} placeholder="Your password"
                  style={{ ...inputFieldStyle, paddingRight: "2.5rem" }} autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(v => !v)} style={eyeBtn}
                  tabIndex={-1} aria-label="Toggle password visibility">
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </label>

            {error && <div style={alertStyle} className="anim-fadeIn">⚠️ {error}</div>}

            <button type="submit" style={{ ...submitBtn, opacity: submitting ? 0.7 : 1 }} disabled={submitting}>
              {submitting ? "Sending OTP…" : "Send OTP →"}
            </button>
          </form>
        )}

        {/* ── STEP 2 FORM ─────────────────────────────────────────────────── */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp} style={{ display: "grid", gap: "1rem" }}>
            {info && (
              <div style={infoStyle} className="anim-fadeIn">
                📧 {info}
              </div>
            )}

            {/* 6 OTP digit boxes */}
            <div>
              <div style={labelText}>Enter 6-Digit OTP</div>
              <div style={otpRow} onPaste={handleOtpPaste}>
                {otpDigits.map((d, i) => (
                  <input
                    key={i}
                    ref={el => { otpRefs.current[i] = el; }}
                    value={d}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleOtpKeyDown(i, e)}
                    inputMode="numeric"
                    maxLength={1}
                    style={{
                      ...otpBox,
                      borderColor: d ? "#00B4D8" : "rgba(202,240,248,0.2)",
                      background: d ? "rgba(0,180,216,0.12)" : "rgba(255,255,255,0.04)",
                    }}
                  />
                ))}
              </div>
            </div>

            {error && <div style={alertStyle} className="anim-fadeIn">⚠️ {error}</div>}

            <button type="submit" style={{ ...submitBtn, opacity: submitting ? 0.7 : 1 }} disabled={submitting}>
              {submitting ? "Verifying…" : "Verify & Sign In ✓"}
            </button>

            {/* Resend + Back */}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem" }}>
              <button type="button" onClick={handleBack} style={ghostBtn}>
                ← Change password
              </button>
              <button type="button"
                onClick={() => { handleBack(); setTimeout(() => {/* re-submit */ }, 50); }}
                style={{ ...ghostBtn, opacity: resendCooldown > 0 ? 0.4 : 1 }}
                disabled={resendCooldown > 0}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
              </button>
            </div>
          </form>
        )}

        <p style={{ textAlign: "center", fontSize: "0.72rem", color: theme.colors.muted, marginTop: "1.25rem" }}>
          Only 2 registered admin emails can access this portal.
        </p>
      </div>
    </div>
  );
};

/* ── Styles ───────────────────────────────────────────────────────────────── */
const pageStyle: React.CSSProperties = { minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: theme.colors.background, position: "relative", overflow: "hidden" };
const particleContainer: React.CSSProperties = { position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 };
const particleBase: React.CSSProperties = { position: "absolute", borderRadius: "50%", background: "rgba(0,180,216,0.18)", filter: "blur(1px)" };
const orb1: React.CSSProperties = { position: "absolute", top: "-120px", left: "-120px", width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(2,62,138,0.45) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 };
const orb2: React.CSSProperties = { position: "absolute", bottom: "-100px", right: "-80px", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,180,216,0.30) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 };
const cardStyle: React.CSSProperties = { position: "relative", zIndex: 1, width: "100%", maxWidth: 440, padding: "2rem 2rem 1.5rem", borderRadius: 20, background: "linear-gradient(145deg, rgba(7,17,31,0.95), rgba(2,62,138,0.18))", boxShadow: "0 24px 60px rgba(2,62,138,0.35), 0 0 0 1px rgba(202,240,248,0.18)", backdropFilter: "blur(16px)", color: theme.colors.text };
const toothIcon: React.CSSProperties = { fontSize: "2.25rem", display: "inline-block", filter: "drop-shadow(0 0 10px rgba(0,180,216,0.6))", animation: "floatUp 4s ease-in-out infinite" };
const roleBadgeStyle = (color: string): React.CSSProperties => ({ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.3rem 0.75rem", borderRadius: 999, background: `${color}22`, border: `1px solid ${color}55`, color, fontWeight: 700, fontSize: "0.8rem", marginBottom: "0.75rem" });
const labelStyle: React.CSSProperties = { display: "grid", gap: "0.3rem" };
const labelText: React.CSSProperties = { fontSize: "0.78rem", color: theme.colors.muted, fontWeight: 600, marginBottom: "0.3rem" };
const inputWrap: React.CSSProperties = { position: "relative", display: "flex", alignItems: "center" };
const inputIcon: React.CSSProperties = { position: "absolute", left: "0.85rem", fontSize: "0.95rem", pointerEvents: "none", userSelect: "none" };
const inputFieldStyle: React.CSSProperties = { width: "100%", padding: "0.75rem 0.85rem 0.75rem 2.5rem", borderRadius: 12, border: "1px solid rgba(202,240,248,0.18)", background: "rgba(255,255,255,0.04)", color: theme.colors.text, outline: "none", fontSize: "0.95rem" };
const eyeBtn: React.CSSProperties = { position: "absolute", right: "0.6rem", background: "transparent", border: "none", cursor: "pointer", fontSize: "1rem", padding: "0.3rem" };
const alertStyle: React.CSSProperties = { padding: "0.6rem 0.9rem", borderRadius: 10, fontSize: "0.83rem", fontWeight: 500, background: "rgba(229,62,62,0.14)", border: "1px solid rgba(229,62,62,0.30)", color: "#fc8181" };
const infoStyle: React.CSSProperties = { padding: "0.6rem 0.9rem", borderRadius: 10, fontSize: "0.83rem", fontWeight: 500, background: "rgba(0,180,216,0.10)", border: "1px solid rgba(0,180,216,0.25)", color: "#90cdf4" };
const submitBtn: React.CSSProperties = { marginTop: "0.1rem", width: "100%", padding: "0.9rem 1rem", borderRadius: 999, background: theme.colors.gradientMain, color: "#fff", fontWeight: 800, fontSize: "1rem", border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(0,119,182,0.45)", transition: "opacity 0.2s, transform 0.15s" };
const ghostBtn: React.CSSProperties = { background: "transparent", border: "none", color: theme.colors.muted, cursor: "pointer", padding: "0.2rem 0.4rem", borderRadius: 6, transition: "color 0.2s", fontSize: "0.78rem" };
const stepIndicator: React.CSSProperties = { display: "flex", alignItems: "center", gap: 0, marginBottom: "0.2rem" };
const stepDot = (active: boolean): React.CSSProperties => ({ width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: active ? "linear-gradient(135deg,#0077B6,#00B4D8)" : "rgba(255,255,255,0.08)", border: `2px solid ${active ? "#00B4D8" : "rgba(202,240,248,0.2)"}`, color: active ? "#fff" : theme.colors.muted, fontWeight: 800, fontSize: "0.8rem", transition: "all 0.3s", flexShrink: 0 });
const stepLine = (active: boolean): React.CSSProperties => ({ flex: 1, height: 2, background: active ? "linear-gradient(90deg,#0077B6,#00B4D8)" : "rgba(202,240,248,0.12)", transition: "background 0.4s" });
const stepLabels: React.CSSProperties = { display: "flex", justifyContent: "space-between", marginBottom: "1rem" };
const otpRow: React.CSSProperties = { display: "flex", gap: "0.5rem", marginTop: "0.5rem" };
const otpBox: React.CSSProperties = { flex: 1, height: 52, textAlign: "center", fontSize: "1.4rem", fontWeight: 800, borderRadius: 10, border: "2px solid rgba(202,240,248,0.2)", background: "rgba(255,255,255,0.04)", color: theme.colors.text, outline: "none", caretColor: "#00B4D8", transition: "border-color 0.2s, background 0.2s" };
