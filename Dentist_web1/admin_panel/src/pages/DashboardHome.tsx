import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";
import { theme } from "../styles/theme";

export { AppointmentsPage } from "./AppointmentsPage";
export { GalleryPage } from "./GalleryPage";
export { GetInTouchPage } from "./GetInTouchPage";
export { OffersPage } from "./OffersPage";
export { ResultsPage } from "./ResultsPage";
export { ServicesPage } from "./ServicesPage";

export const DashboardHome = () => {
  const { content } = useContent();

  const stats = [
    { label: "Appointments", value: content.appointments.length, icon: "📅", color: "#00B4D8", href: "/appointments" },
    { label: "Gallery Images", value: content.gallery.length, icon: "🖼️", color: "#68D391", href: "/gallery" },
    { label: "Active Offers", value: content.offers.filter((o) => o.active).length, icon: "🎁", color: "#FBD38D", href: "/offers" },
    { label: "Doctors", value: content.doctors.length, icon: "👨‍⚕️", color: "#B794F4", href: "/about" }
  ];

  const sections = [
    { href: "/appointments", label: "Appointments", icon: "📅", desc: "View & manage patient bookings. Confirm, complete or cancel.", color: "#00B4D8" },
    { href: "/gallery", label: "Gallery", icon: "🖼️", desc: "Add/remove clinic photos & edit the 4 stat boxes.", color: "#68D391" },
    { href: "/results", label: "Our Results", icon: "✅", desc: "Showcase successful treatments with before & after photo pairs.", color: "#90CDF4" },
    { href: "/offers", label: "Special Offers", icon: "🎁", desc: "Create limited-time deals and toggle their visibility.", color: "#FBD38D" },
    { href: "/get-in-touch", label: "Get In Touch", icon: "📞", desc: "Edit contact info and manage the FAQ accordion.", color: "#F687B3" },
    { href: "/services", label: "Services", icon: "🦷", desc: "Add, edit, or remove the dental services you offer.", color: "#B794F4" },
    { href: "/about", label: "About Us", icon: "👨‍⚕️", desc: "Add/edit/remove doctor cards shown in the About Us section.", color: "#FBD38D" }
  ];

  return (
    <div style={{ display: "grid", gap: "1.75rem" }}>
      <div style={welcomeBanner}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 900 }}>Welcome to Admin Dashboard 🦷</h2>
          <p style={{ margin: "0.3rem 0 0", color: theme.colors.muted, fontSize: "0.9rem" }}>
            Manage all sections of the Nath Dental Care website from here.
          </p>
        </div>
        <span style={{ fontSize: "2.5rem", filter: "drop-shadow(0 0 10px rgba(0,180,216,0.5))" }}>🏥</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem" }}>
        {stats.map((s) => (
          <Link to={s.href} key={s.label} style={{ textDecoration: "none" }}>
            <div style={statCard(s.color)}>
              <span style={{ fontSize: "1.7rem" }}>{s.icon}</span>
              <div style={{ fontSize: "2rem", fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.78rem", color: theme.colors.muted, fontWeight: 600 }}>{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div>
        <h3 style={{ margin: "0 0 0.85rem", fontSize: "0.88rem", color: theme.colors.muted, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Manage Sections
        </h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
          {sections.map((s) => (
            <Link to={s.href} key={s.href} style={{ textDecoration: "none" }}>
              <div style={sectionCard()}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.5rem" }}>
                  <span style={{ fontSize: "1.4rem" }}>{s.icon}</span>
                  <span style={{ fontWeight: 800, fontSize: "1rem", color: s.color }}>{s.label}</span>
                </div>
                <p style={{ margin: 0, fontSize: "0.83rem", color: theme.colors.muted, lineHeight: 1.5 }}>{s.desc}</p>
                <div style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: s.color, fontWeight: 700 }}>Manage →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const welcomeBanner: React.CSSProperties = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "1.25rem 1.5rem", borderRadius: 16,
  background: "linear-gradient(135deg, rgba(2,62,138,0.45) 0%, rgba(0,180,216,0.20) 100%)",
  border: "1px solid rgba(0,180,216,0.22)", boxShadow: "0 4px 24px rgba(0,119,182,0.25)"
};
const statCard = (color: string): React.CSSProperties => ({
  display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "0.3rem",
  padding: "1.1rem 1.25rem", borderRadius: 14,
  background: `${color}0d`, border: `1px solid ${color}30`,
  boxShadow: `0 4px 20px ${color}15`, cursor: "pointer"
});
const sectionCard = (): React.CSSProperties => ({
  padding: "1.1rem 1.25rem", borderRadius: 14,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  cursor: "pointer", boxShadow: theme.colors.shadowCard
});
