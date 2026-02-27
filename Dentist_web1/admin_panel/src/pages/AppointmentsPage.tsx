import React, { useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

type Tab = "bookings" | "formconfig";

const STATUS_LABELS = {
  PENDING: { label: "Pending", color: "#d69e2e", bg: "rgba(214,158,46,0.15)" },
  CONFIRMED: { label: "Confirmed", color: "#00B4D8", bg: "rgba(0,180,216,0.12)" },
  COMPLETED: { label: "Completed", color: "#68d391", bg: "rgba(56,161,105,0.15)" },
  CANCELLED: { label: "Cancelled", color: "#fc8181", bg: "rgba(229,62,62,0.12)" }
} as const;

export const AppointmentsPage = () => {
  const [tab, setTab] = useState<Tab>("bookings");
  return (
    <SectionGate title="Appointments" icon="📅" sectionKey="appointments">
      <div style={{ display: "grid", gap: "1.5rem" }}>
        <div style={tabBar}>
          {(["bookings", "formconfig"] as Tab[]).map((t) => (
            <button key={t} style={tabBtn(tab === t)} onClick={() => setTab(t)}>
              {t === "bookings" ? "📋 Bookings" : "⚙️ Form Config"}
            </button>
          ))}
        </div>
        {tab === "bookings" ? <BookingsTab /> : <FormConfigTab />}
      </div>
    </SectionGate>
  );
};

const BookingsTab = () => {
  const { content, updateAppointment, removeAppointment } = useContent();
  const [confirm, setConfirm] = useState<string | null>(null);

  if (content.appointments.length === 0) {
    return <EmptyState icon="📅" text="No appointments yet. They appear here when patients book via the website." />;
  }

  return (
    <div style={{ display: "grid", gap: "0.85rem" }}>
      <h3 style={sectionLabel}>All Bookings ({content.appointments.length})</h3>
      {content.appointments.map((appt) => {
        const s = STATUS_LABELS[appt.status];
        return (
          <div key={appt.id} style={apptCard}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "flex-start" }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: "0.25rem" }}>{appt.patientName}</div>
                <div style={{ fontSize: "0.8rem", color: theme.colors.muted }}>
                  📱 {appt.mobileNumber}{appt.email ? ` • 📧 ${appt.email}` : ""}
                </div>
                <div style={{ fontSize: "0.8rem", color: theme.colors.muted, marginTop: "0.2rem" }}>
                  📅 {appt.dateISO} • ⏰ {appt.time}{appt.service ? ` • 🦷 ${appt.service}` : ""}
                </div>
                {appt.notes && <div style={{ fontSize: "0.78rem", color: theme.colors.muted, marginTop: "0.25rem", fontStyle: "italic" }}>Note: {appt.notes}</div>}
              </div>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ ...statusChip, background: s.bg, color: s.color }}>{s.label}</span>
                {(["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const).map((stat) =>
                  stat !== appt.status ? (
                    <button key={stat}
                      style={{
                        ...secondaryBtn, fontSize: "0.72rem", padding: "0.3rem 0.65rem",
                        borderColor: STATUS_LABELS[stat].color + "44", color: STATUS_LABELS[stat].color
                      }}
                      onClick={() => updateAppointment(appt.id, { status: stat })}>
                      {STATUS_LABELS[stat].label}
                    </button>
                  ) : null
                )}
                {confirm === appt.id ? (
                  <>
                    <button style={{ ...dangerBtn, fontSize: "0.72rem" }}
                      onClick={() => { removeAppointment(appt.id); setConfirm(null); }}>Confirm Delete</button>
                    <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.72rem" }}
                      onClick={() => setConfirm(null)}>Cancel</button>
                  </>
                ) : (
                  <button style={{ ...dangerBtn, fontSize: "0.72rem" }} onClick={() => setConfirm(appt.id)}>🗑</button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const FormConfigTab = () => {
  const { content, updateBookingFormConfig } = useContent();
  const cfg = content.bookingFormConfig;
  const [newService, setNewService] = useState("");
  const [newSlot, setNewSlot] = useState("");
  const [saved, setSaved] = useState(false);

  const flash = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const addService = () => {
    const s = newService.trim();
    if (!s || cfg.services.includes(s)) return;
    updateBookingFormConfig({ services: [...cfg.services, s] });
    setNewService(""); flash();
  };
  const removeService = (s: string) => {
    updateBookingFormConfig({ services: cfg.services.filter((x) => x !== s) }); flash();
  };
  const addSlot = () => {
    const s = newSlot.trim();
    if (!s || cfg.timeSlots.includes(s)) return;
    updateBookingFormConfig({ timeSlots: [...cfg.timeSlots, s] });
    setNewSlot(""); flash();
  };
  const removeSlot = (s: string) => {
    updateBookingFormConfig({ timeSlots: cfg.timeSlots.filter((x) => x !== s), unavailableSlots: cfg.unavailableSlots.filter((x) => x !== s) });
    flash();
  };
  const toggleUnavail = (s: string) => {
    const isUnavail = cfg.unavailableSlots.includes(s);
    updateBookingFormConfig({ unavailableSlots: isUnavail ? cfg.unavailableSlots.filter((x) => x !== s) : [...cfg.unavailableSlots, s] });
    flash();
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      {saved && <div style={savedBanner}>✅ Changes saved to booking form!</div>}

      <div style={formCard}>
        <h3 style={formTitle}>🦷 Services List</h3>
        <p style={{ margin: "0 0 1rem", fontSize: "0.83rem", color: theme.colors.muted }}>
          These appear in the "Select Service" dropdown on the booking form.
        </p>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.85rem" }}>
          <input value={newService} onChange={(e) => setNewService(e.target.value)}
            placeholder="New service name…" style={{ ...inputStyle, flex: 1 }}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addService(); } }} />
          <button style={primaryBtn} onClick={addService}>Add</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {cfg.services.map((s) => (
            <span key={s} style={serviceChip}>
              {s}
              <button style={chipRemoveBtn} onClick={() => removeService(s)}>×</button>
            </span>
          ))}
        </div>
      </div>

      <div style={formCard}>
        <h3 style={formTitle}>⏰ Time Slots</h3>
        <p style={{ margin: "0 0 1rem", fontSize: "0.83rem", color: theme.colors.muted }}>
          Click a slot to toggle <strong style={{ color: "#fc8181" }}>unavailable</strong>. Click × to remove it.
        </p>
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.85rem" }}>
          <input value={newSlot} onChange={(e) => setNewSlot(e.target.value)}
            placeholder='Add time slot (e.g. "6:00 PM")' style={{ ...inputStyle, flex: 1 }}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSlot(); } }} />
          <button style={primaryBtn} onClick={addSlot}>Add</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {cfg.timeSlots.map((s) => {
            const unavail = cfg.unavailableSlots.includes(s);
            return (
              <div key={s} style={slotChip(unavail)}>
                <button onClick={() => toggleUnavail(s)}
                  style={{ background: "none", border: "none", color: "inherit", cursor: "pointer", fontWeight: 700, fontSize: "0.83rem", padding: 0 }}>
                  {s}
                </button>
                <button style={{ ...chipRemoveBtn, color: unavail ? "#fc8181" : theme.colors.muted }}
                  onClick={() => removeSlot(s)}>×</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const tabBar: React.CSSProperties = {
  display: "flex", gap: "0.5rem",
  borderBottom: `1px solid ${theme.colors.border}`, paddingBottom: "0.75rem"
};
const tabBtn = (active: boolean): React.CSSProperties => ({
  padding: "0.5rem 1rem", borderRadius: 999,
  background: active ? "rgba(0,180,216,0.15)" : "transparent",
  border: `1px solid ${active ? "rgba(0,180,216,0.35)" : theme.colors.border}`,
  color: active ? theme.colors.accentLight : theme.colors.muted,
  fontWeight: 700, fontSize: "0.85rem", cursor: "pointer",
  boxShadow: active ? "0 0 12px rgba(0,180,216,0.2)" : "none"
});
const apptCard: React.CSSProperties = {
  padding: "1rem 1.2rem", borderRadius: 14,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  boxShadow: theme.colors.shadowCard
};
const statusChip: React.CSSProperties = { padding: "0.25rem 0.65rem", borderRadius: 999, fontWeight: 700, fontSize: "0.75rem", flexShrink: 0 };
const savedBanner: React.CSSProperties = {
  padding: "0.7rem 1rem", borderRadius: 10,
  background: "rgba(56,161,105,0.14)", border: "1px solid rgba(56,161,105,0.28)",
  color: "#68d391", fontSize: "0.88rem", fontWeight: 600
};
const serviceChip: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: "0.3rem",
  padding: "0.3rem 0.75rem", borderRadius: 999,
  background: "rgba(0,119,182,0.2)", border: "1px solid rgba(0,180,216,0.25)",
  color: theme.colors.accentLight, fontSize: "0.83rem", fontWeight: 600
};
const slotChip = (unavail: boolean): React.CSSProperties => ({
  display: "inline-flex", alignItems: "center", gap: "0.25rem",
  padding: "0.3rem 0.65rem", borderRadius: 999, fontSize: "0.82rem", fontWeight: 600,
  background: unavail ? "rgba(229,62,62,0.12)" : "rgba(56,161,105,0.13)",
  border: `1px solid ${unavail ? "rgba(229,62,62,0.3)" : "rgba(56,161,105,0.28)"}`,
  color: unavail ? "#fc8181" : "#68d391", cursor: "pointer"
});
const chipRemoveBtn: React.CSSProperties = {
  background: "none", border: "none", cursor: "pointer",
  fontSize: "1rem", lineHeight: 1, padding: "0 0.1rem", color: theme.colors.muted
};
