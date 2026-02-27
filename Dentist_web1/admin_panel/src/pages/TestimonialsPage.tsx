import React, { useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";
import type { Testimonial } from "../types/content";

const STARS = [1, 2, 3, 4, 5];

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
    return (
        <div style={{ display: "flex", gap: "0.25rem" }}>
            {STARS.map(n => (
                <button key={n} type="button"
                    style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.3rem", color: n <= value ? "#F6AD55" : "rgba(255,255,255,0.2)", transition: "color 0.15s" }}
                    onClick={() => onChange(n)}>★</button>
            ))}
        </div>
    );
}

export const TestimonialsPage = () => {
    const { content, addTestimonial, updateTestimonial, removeTestimonial } = useContent();

    // Add form state
    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [text, setText] = useState("");
    const [rating, setRating] = useState(5);
    const [approved, setApproved] = useState(true);

    // Edit state
    const [editing, setEditing] = useState<string | null>(null);
    const [editData, setEditData] = useState<Partial<Testimonial>>({});
    const [confirm, setConfirm] = useState<string | null>(null);

    const autoInitials = (n: string) =>
        n.trim().split(" ").map(w => w[0] ?? "").join("").toUpperCase().slice(0, 2);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !text.trim()) return;
        await addTestimonial({ name: name.trim(), role: role.trim(), initials: autoInitials(name), rating, text: text.trim(), approved });
        setName(""); setRole(""); setText(""); setRating(5); setApproved(true);
    };

    const startEdit = (t: Testimonial) => {
        setEditing(t.id);
        setEditData({ name: t.name, role: t.role, text: t.text, rating: t.rating, approved: t.approved });
    };

    const saveEdit = async (id: string) => {
        if (!editData.name?.trim() || !editData.text?.trim()) return;
        await updateTestimonial(id, { ...editData, initials: autoInitials(editData.name ?? "") });
        setEditing(null); setEditData({});
    };

    return (
        <SectionGate title="Testimonials" icon="⭐" sectionKey="testimonials">
            <div style={{ display: "grid", gap: "1.75rem" }}>

                {/* ── Add testimonial ── */}
                <div style={formCard}>
                    <h3 style={formTitle}>Add Patient Review</h3>
                    <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.7rem", maxWidth: 560 }}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                            <input value={name} onChange={e => setName(e.target.value)}
                                placeholder="Patient name *" style={inputStyle} required />
                            <input value={role} onChange={e => setRole(e.target.value)}
                                placeholder="Role / Profession (optional)" style={inputStyle} />
                        </div>
                        <textarea value={text} onChange={e => setText(e.target.value)}
                            placeholder="Patient review / testimonial *" rows={3} required
                            style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} />
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <span style={{ fontSize: "0.83rem", color: theme.colors.muted }}>Rating:</span>
                                <StarPicker value={rating} onChange={setRating} />
                            </div>
                            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.83rem", color: theme.colors.muted, cursor: "pointer" }}>
                                <input type="checkbox" checked={approved} onChange={e => setApproved(e.target.checked)} />
                                Show on website (approved)
                            </label>
                        </div>
                        <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Testimonial</button>
                    </form>
                </div>

                {/* ── List ── */}
                <div>
                    <h3 style={sectionLabel}>All Testimonials ({content.testimonials.length})</h3>
                    {content.testimonials.length === 0 ? (
                        <EmptyState icon="⭐" text="No testimonials yet. Add the first one above!" />
                    ) : (
                        <div style={{ display: "grid", gap: "0.8rem" }}>
                            {content.testimonials.map(t => (
                                <div key={t.id} style={card}>
                                    {editing === t.id ? (
                                        /* ── Edit mode ── */
                                        <div style={{ display: "grid", gap: "0.6rem" }}>
                                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                                                <input value={editData.name ?? ""} onChange={e => setEditData(d => ({ ...d, name: e.target.value }))}
                                                    placeholder="Patient name" style={inputStyle} />
                                                <input value={editData.role ?? ""} onChange={e => setEditData(d => ({ ...d, role: e.target.value }))}
                                                    placeholder="Role / Profession" style={inputStyle} />
                                            </div>
                                            <textarea value={editData.text ?? ""} onChange={e => setEditData(d => ({ ...d, text: e.target.value }))}
                                                rows={3} style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} />
                                            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                                    <span style={{ fontSize: "0.83rem", color: theme.colors.muted }}>Rating:</span>
                                                    <StarPicker value={editData.rating ?? 5} onChange={v => setEditData(d => ({ ...d, rating: v }))} />
                                                </div>
                                                <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.83rem", color: theme.colors.muted, cursor: "pointer" }}>
                                                    <input type="checkbox" checked={editData.approved ?? true} onChange={e => setEditData(d => ({ ...d, approved: e.target.checked }))} />
                                                    Show on website
                                                </label>
                                            </div>
                                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                                <button style={{ ...primaryBtn, fontSize: "0.8rem", padding: "0.45rem 0.9rem" }} onClick={() => saveEdit(t.id)}>Save</button>
                                                <button style={{ ...secondaryBtn, fontSize: "0.8rem" }} onClick={() => setEditing(null)}>Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        /* ── View mode ── */
                                        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                                            <div style={{ flex: 1, minWidth: 220 }}>
                                                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.3rem" }}>
                                                    <div style={avatar}>{t.initials}</div>
                                                    <div>
                                                        <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>{t.name}</div>
                                                        {t.role && <div style={{ fontSize: "0.78rem", color: theme.colors.muted }}>{t.role}</div>}
                                                    </div>
                                                    <div style={{ marginLeft: "auto", display: "flex", gap: "2px" }}>
                                                        {STARS.map(n => (
                                                            <span key={n} style={{ fontSize: "0.9rem", color: n <= t.rating ? "#F6AD55" : "rgba(255,255,255,0.15)" }}>★</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <p style={{ fontSize: "0.85rem", color: theme.colors.muted, lineHeight: 1.55, margin: 0 }}>"{t.text}"</p>
                                                <div style={{ marginTop: "0.4rem" }}>
                                                    <span style={{ ...statusChip, ...(t.approved ? approvedStyle : pendingStyle) }}>
                                                        {t.approved ? "✅ Shown on website" : "👁️ Hidden (pending)"}
                                                    </span>
                                                </div>
                                            </div>
                                            <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0, flexWrap: "wrap" }}>
                                                <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => updateTestimonial(t.id, { approved: !t.approved })}>
                                                    {t.approved ? "Hide" : "Approve"}
                                                </button>
                                                <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => startEdit(t)}>✏️ Edit</button>
                                                {confirm === t.id ? (
                                                    <>
                                                        <button style={{ ...dangerBtn, fontSize: "0.72rem" }} onClick={() => { removeTestimonial(t.id); setConfirm(null); }}>Confirm</button>
                                                        <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.72rem" }} onClick={() => setConfirm(null)}>Cancel</button>
                                                    </>
                                                ) : (
                                                    <button style={dangerBtn} onClick={() => setConfirm(t.id)}>🗑</button>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </SectionGate>
    );
};

/* ── Styles ── */
const card: React.CSSProperties = {
    padding: "1rem 1.2rem", borderRadius: 14,
    background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.colors.shadowCard
};
const avatar: React.CSSProperties = {
    width: 38, height: 38, borderRadius: "50%",
    background: "linear-gradient(135deg, rgba(0,180,216,0.5), rgba(0,119,182,0.5))",
    border: "2px solid rgba(0,180,216,0.4)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontWeight: 800, fontSize: "0.82rem", flexShrink: 0
};
const statusChip: React.CSSProperties = {
    display: "inline-block", padding: "0.18rem 0.6rem",
    borderRadius: 999, fontSize: "0.72rem", fontWeight: 600
};
const approvedStyle: React.CSSProperties = {
    background: "rgba(56,161,105,0.14)", border: "1px solid rgba(56,161,105,0.3)", color: "#68d391"
};
const pendingStyle: React.CSSProperties = {
    background: "rgba(214,158,46,0.14)", border: "1px solid rgba(214,158,46,0.3)", color: "#F6AD55"
};
