import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { canAccess, type SectionKey } from "../config/permissions";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

interface Props { children: ReactNode; }

const NAV_ITEMS: Array<{ href: string; label: string; icon: string; sectionKey: SectionKey }> = [
  { href: "/", label: "Dashboard", icon: "🏠", sectionKey: "dashboard" },
  { href: "/appointments", label: "Appointments", icon: "📅", sectionKey: "appointments" },
  { href: "/gallery", label: "Gallery", icon: "🖼️", sectionKey: "gallery" },
  { href: "/results", label: "Our Results", icon: "✅", sectionKey: "results" },
  { href: "/offers", label: "Special Offers", icon: "🎁", sectionKey: "offers" },
  { href: "/get-in-touch", label: "Get In Touch", icon: "📞", sectionKey: "getInTouch" },
  { href: "/services", label: "Services", icon: "🦷", sectionKey: "services" },
  { href: "/about", label: "About Us", icon: "👨‍⚕️", sectionKey: "about" },
  { href: "/testimonials", label: "Testimonials", icon: "⭐", sectionKey: "testimonials" }
];


const ROLE_LABEL: Record<string, string> = {
  DEVELOPER: "Developer",
  MAIN_DOCTOR: "Main Doctor",
  SECOND_DOCTOR: "Second Doctor",
  RECEPTIONIST: "Receptionist",
  EXTRA: "Extra Staff"
};
const ROLE_COLOR: Record<string, string> = {
  DEVELOPER: "#00B4D8",
  MAIN_DOCTOR: "#68D391",
  SECOND_DOCTOR: "#90CDF4",
  RECEPTIONIST: "#FBD38D",
  EXTRA: "#B794F4"
};

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

function pageTitle(pathname: string) {
  return NAV_ITEMS.find((n) => n.href === pathname)?.label ?? "Dashboard";
}

export const DashboardLayout = ({ children }: Props) => {
  const { state, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (state.status !== "authenticated") return <>{children}</>;
  const role = state.user.role;
  const roleColor = ROLE_COLOR[role] ?? "#00B4D8";

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: theme.colors.background }}>

      {/* ── Sidebar ───────────────────────────────────── */}
      <aside style={sidebarStyle(sidebarOpen)}>
        {/* Brand */}
        <div style={brandWrap}>
          <span style={{ fontSize: "1.5rem", filter: "drop-shadow(0 0 8px rgba(0,180,216,0.6))" }}>🦷</span>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize: "1.1rem", fontWeight: 900, letterSpacing: "-0.02em" }}>Dentist Admin</div>
              <div style={{ fontSize: "0.7rem", color: theme.colors.muted, marginTop: "1px" }}>Nath Dental Care</div>
            </div>
          )}
        </div>

        {/* User card */}
        {sidebarOpen && (
          <div style={userCard(roleColor)} className="anim-fadeIn">
            <div style={avatarStyle(roleColor)}>{initials(state.user.name)}</div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ fontWeight: 700, fontSize: "0.9rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {state.user.name}
              </div>
              <div style={{ fontSize: "0.7rem", color: roleColor, fontWeight: 600 }}>
                {ROLE_LABEL[role] ?? role}
              </div>
            </div>
          </div>
        )}

        <div style={{ width: "100%", height: 1, background: theme.colors.border, margin: "0.75rem 0" }} />

        {/* Nav */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "0.3rem", flex: 1 }}>
          {NAV_ITEMS.map((item) => {
            const allowed = canAccess(role, item.sectionKey);
            const active = location.pathname === item.href;
            return (
              <Link
                key={item.href}
                to={allowed ? item.href : location.pathname}
                onClick={(e) => { if (!allowed) e.preventDefault(); }}
                title={!sidebarOpen ? item.label : undefined}
                style={navLink({ active, disabled: !allowed, collapsed: !sidebarOpen })}
              >
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{item.icon}</span>
                {sidebarOpen && <span style={{ whiteSpace: "nowrap" }}>{item.label}</span>}
                {active && sidebarOpen && <span style={activeIndicator} />}
              </Link>
            );
          })}
        </nav>

        <div style={{ borderTop: `1px solid ${theme.colors.border}`, paddingTop: "0.75rem", marginTop: "0.75rem" }}>
          {/* Logout */}
          <button
            type="button"
            onClick={() => { logout(); navigate("/login"); }}
            style={logoutBtn(sidebarOpen)}
          >
            <span style={{ fontSize: "1rem" }}>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main ──────────────────────────────────────── */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Header */}
        <header style={headerStyle}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              style={hamburgerBtn}
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? "✕" : "☰"}
            </button>
            <div>
              <div style={{ fontWeight: 900, fontSize: "1.2rem", letterSpacing: "-0.01em" }}>
                {pageTitle(location.pathname)}
              </div>
              <div style={{ fontSize: "0.75rem", color: theme.colors.muted }}>
                {location.pathname === "/" ? "Welcome back — here's your overview" : `Manage ${pageTitle(location.pathname)}`}
              </div>
            </div>
          </div>

          {/* Right side: role badge + avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={rolePill(roleColor)}>{ROLE_LABEL[role] ?? role}</div>
            <div style={headerAvatar(roleColor)}>{initials(state.user.name)}</div>
          </div>
        </header>

        {/* Content */}
        <div style={{ padding: "1.5rem", flex: 1, overflowY: "auto" }} className="anim-fadeIn">
          {children}
        </div>
      </main>
    </div>
  );
};

/* ── Styles ──────────────────────────────────────────────── */

const sidebarStyle = (open: boolean): React.CSSProperties => ({
  width: open ? 248 : 64,
  minHeight: "100vh",
  background: theme.colors.sidebar,
  color: theme.colors.onSidebar,
  padding: open ? "1.25rem 0.85rem" : "1.25rem 0.65rem",
  display: "flex",
  flexDirection: "column",
  alignItems: open ? "stretch" : "center",
  borderRight: `1px solid ${theme.colors.border}`,
  transition: "width 0.3s ease, padding 0.3s ease",
  overflow: "hidden",
  flexShrink: 0
});

const brandWrap: React.CSSProperties = {
  display: "flex", alignItems: "center", gap: "0.65rem",
  marginBottom: "1rem", padding: "0 0.25rem"
};

const userCard = (roleColor: string): React.CSSProperties => ({
  display: "flex", alignItems: "center", gap: "0.6rem",
  padding: "0.65rem 0.75rem",
  borderRadius: 12,
  background: `${roleColor}11`,
  border: `1px solid ${roleColor}33`
});

const avatarStyle = (color: string): React.CSSProperties => ({
  width: 34, height: 34, borderRadius: "50%",
  background: `linear-gradient(135deg, ${color}88, ${color}44)`,
  border: `2px solid ${color}66`,
  display: "flex", alignItems: "center", justifyContent: "center",
  fontWeight: 800, fontSize: "0.8rem", flexShrink: 0
});

const navLink = ({ active, disabled, collapsed }: { active: boolean; disabled: boolean; collapsed: boolean }): React.CSSProperties => ({
  display: "flex",
  alignItems: "center",
  gap: "0.6rem",
  padding: collapsed ? "0.65rem" : "0.6rem 0.75rem",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: "0.88rem",
  color: disabled ? "rgba(238,246,255,0.35)" : theme.colors.onSidebar,
  background: active ? "rgba(0,180,216,0.12)" : "transparent",
  border: `1px solid ${active ? "rgba(0,180,216,0.28)" : "transparent"}`,
  cursor: disabled ? "not-allowed" : "pointer",
  opacity: disabled ? 0.6 : 1,
  position: "relative",
  justifyContent: collapsed ? "center" : "flex-start",
  transition: "background 0.2s, border-color 0.2s",
  boxShadow: active ? "0 0 12px rgba(0,180,216,0.2)" : "none",
  textDecoration: "none"
});

const activeIndicator: React.CSSProperties = {
  position: "absolute", right: "0.75rem",
  width: 6, height: 6, borderRadius: "50%",
  background: theme.colors.accent,
  boxShadow: `0 0 8px ${theme.colors.accent}`
};

const logoutBtn = (open: boolean): React.CSSProperties => ({
  display: "flex", alignItems: "center", gap: "0.5rem",
  justifyContent: open ? "flex-start" : "center",
  width: "100%",
  padding: "0.65rem 0.75rem",
  borderRadius: 10,
  background: "rgba(229,62,62,0.1)",
  color: "#fc8181",
  border: "1px solid rgba(229,62,62,0.22)",
  fontWeight: 700, fontSize: "0.88rem",
  cursor: "pointer",
  transition: "background 0.2s"
});

const headerStyle: React.CSSProperties = {
  padding: "1rem 1.5rem",
  borderBottom: `1px solid ${theme.colors.border}`,
  background: "linear-gradient(180deg, rgba(2,62,138,0.15) 0%, transparent 100%)",
  backdropFilter: "blur(8px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "1rem",
  position: "sticky", top: 0, zIndex: 10
};

const hamburgerBtn: React.CSSProperties = {
  width: 36, height: 36, borderRadius: 8,
  background: "rgba(255,255,255,0.06)",
  border: `1px solid ${theme.colors.border}`,
  color: theme.colors.text,
  fontSize: "1rem",
  display: "flex", alignItems: "center", justifyContent: "center",
  cursor: "pointer", flexShrink: 0
};

const rolePill = (color: string): React.CSSProperties => ({
  padding: "0.3rem 0.75rem",
  borderRadius: 999,
  background: `${color}18`,
  border: `1px solid ${color}40`,
  color, fontWeight: 700, fontSize: "0.75rem"
});

const headerAvatar = (color: string): React.CSSProperties => ({
  width: 34, height: 34, borderRadius: "50%",
  background: `linear-gradient(135deg, ${color}88, ${color}44)`,
  border: `2px solid ${color}55`,
  display: "flex", alignItems: "center", justifyContent: "center",
  fontWeight: 800, fontSize: "0.8rem", flexShrink: 0
});
