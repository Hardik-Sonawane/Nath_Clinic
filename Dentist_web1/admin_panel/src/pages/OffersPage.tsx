import React, { useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

export const OffersPage = () => {
  const { content, addOffer, updateOffer, removeOffer } = useContent();
  const [badge, setBadge] = useState("");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addOffer({ badge: badge.trim(), title: title.trim(), desc: desc.trim(), active: true });
    setBadge(""); setTitle(""); setDesc("");
  };

  return (
    <SectionGate title="Special Offers" icon="🎁" sectionKey="offers">
      <div style={{ display: "grid", gap: "1.75rem" }}>
        <div style={formCard}>
          <h3 style={formTitle}>Add New Offer</h3>
          <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.7rem", maxWidth: 520 }}>
            <input value={badge} onChange={(e) => setBadge(e.target.value)}
              placeholder='Badge text (e.g. "30% OFF", "FREE CONSULT")' style={inputStyle} />
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Offer title (e.g. First Visit Special)" style={inputStyle} required />
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)}
              placeholder="Offer description — what's included and when it expires"
              rows={3} style={{ ...inputStyle, resize: "vertical" }} />
            {title && (
              <div style={offerPreview}>
                {badge && <span style={badgeChip}>{badge}</span>}
                <div style={{ fontWeight: 800, fontSize: "1rem" }}>{title}</div>
                {desc && <div style={{ fontSize: "0.82rem", color: theme.colors.muted, marginTop: "0.2rem" }}>{desc}</div>}
              </div>
            )}
            <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Offer</button>
          </form>
        </div>

        <div>
          <h3 style={sectionLabel}>Offers ({content.offers.length})</h3>
          {content.offers.length === 0 ? (
            <EmptyState icon="🎁" text="No offers yet. Create your first offer above." />
          ) : (
            <div style={{ display: "grid", gap: "0.9rem" }}>
              {content.offers.map((offer) => (
                <div key={offer.id} style={offerCard(offer.active)}>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                        {offer.badge && <span style={badgeChip}>{offer.badge}</span>}
                        <span style={{ fontWeight: 800, fontSize: "0.95rem" }}>{offer.title}</span>
                        <span style={statusChip(offer.active)}>{offer.active ? "Active" : "Inactive"}</span>
                      </div>
                      {offer.desc && <div style={{ fontSize: "0.82rem", color: theme.colors.muted, lineHeight: 1.5 }}>{offer.desc}</div>}
                    </div>
                    <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0, flexWrap: "wrap" }}>
                      <button
                        style={{
                          ...secondaryBtn, borderColor: offer.active ? "rgba(229,62,62,0.3)" : "rgba(56,161,105,0.3)",
                          color: offer.active ? "#fc8181" : "#68d391", fontSize: "0.78rem"
                        }}
                        onClick={() => updateOffer(offer.id, { active: !offer.active })}>
                        {offer.active ? "Deactivate" : "Activate"}
                      </button>
                      {confirm === offer.id ? (
                        <>
                          <button style={{ ...dangerBtn, fontSize: "0.75rem" }}
                            onClick={() => { removeOffer(offer.id); setConfirm(null); }}>Confirm</button>
                          <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.75rem" }}
                            onClick={() => setConfirm(null)}>Cancel</button>
                        </>
                      ) : (
                        <button style={dangerBtn} onClick={() => setConfirm(offer.id)}>🗑 Delete</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionGate>
  );
};

const offerCard = (active: boolean): React.CSSProperties => ({
  padding: "1rem 1.2rem", borderRadius: 14,
  background: theme.colors.surface,
  border: `1px solid ${active ? "rgba(0,180,216,0.22)" : theme.colors.border}`,
  boxShadow: active ? "0 4px 20px rgba(0,180,216,0.10)" : theme.colors.shadowCard,
  opacity: active ? 1 : 0.7
});
const offerPreview: React.CSSProperties = {
  padding: "0.8rem 1rem", borderRadius: 10,
  background: "linear-gradient(135deg, rgba(2,62,138,0.35), rgba(0,180,216,0.15))",
  border: "1px solid rgba(0,180,216,0.25)"
};
const badgeChip: React.CSSProperties = {
  display: "inline-flex", alignItems: "center",
  padding: "0.2rem 0.55rem", borderRadius: 999,
  background: "linear-gradient(135deg, #023E8A, #0077B6)",
  color: "#fff", fontWeight: 800, fontSize: "0.72rem", letterSpacing: "0.05em"
};
const statusChip = (active: boolean): React.CSSProperties => ({
  display: "inline-flex", alignItems: "center", gap: "0.25rem",
  padding: "0.15rem 0.5rem", borderRadius: 999,
  background: active ? "rgba(56,161,105,0.15)" : "rgba(229,62,62,0.10)",
  color: active ? "#68d391" : "#fc8181",
  fontSize: "0.72rem", fontWeight: 700,
  border: `1px solid ${active ? "rgba(56,161,105,0.3)" : "rgba(229,62,62,0.25)"}`
});
