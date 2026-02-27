import React, { useRef, useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

function readAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export const AboutPage = () => {
    const { content, addDoctor, updateDoctor, removeDoctor } = useContent();

    const [name, setName] = useState("");
    const [role, setRole] = useState("");
    const [initials, setInitials] = useState("");
    const [photo, setPhoto] = useState("");
    const [photoName, setPhotoName] = useState("");

    const [editing, setEditing] = useState<string | null>(null);
    const [eName, setEName] = useState("");
    const [eRole, setERole] = useState("");
    const [eInit, setEInit] = useState("");
    const [ePhoto, setEPhoto] = useState("");

    const [confirm, setConfirm] = useState<string | null>(null);
    const fileRef = useRef<HTMLInputElement>(null);
    const eFileRef = useRef<HTMLInputElement>(null);

    // Auto-generate initials from name
    const autoInitials = (n: string) =>
        n.trim().split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase()).slice(0, 2).join("");

    const handleNameChange = (v: string) => {
        setName(v);
        if (!initials || initials === autoInitials(name)) setInitials(autoInitials(v));
    };

    const handlePhotoFile = async (e: React.ChangeEvent<HTMLInputElement>, setter: (s: string) => void, nameSetter?: (s: string) => void) => {
        const file = e.target.files?.[0]; if (!file) return;
        const b64 = await readAsDataUrl(file);
        setter(b64);
        if (nameSetter) nameSetter(file.name);
    };

    const handleAdd = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !role.trim()) return;
        addDoctor({ name: name.trim(), role: role.trim(), initials: initials.trim() || autoInitials(name), photoUrl: photo });
        setName(""); setRole(""); setInitials(""); setPhoto(""); setPhotoName("");
        if (fileRef.current) fileRef.current.value = "";
    };

    const startEdit = (id: string) => {
        const d = content.doctors.find((x) => x.id === id); if (!d) return;
        setEditing(id); setEName(d.name); setERole(d.role); setEInit(d.initials); setEPhoto(d.photoUrl || "");
    };
    const saveEdit = (id: string) => {
        if (!eName.trim() || !eRole.trim()) return;
        updateDoctor(id, { name: eName.trim(), role: eRole.trim(), initials: eInit.trim() || autoInitials(eName), photoUrl: ePhoto });
        setEditing(null);
    };

    const sorted = [...content.doctors].sort((a, b) => a.order - b.order);

    return (
        <SectionGate title="About Us — Doctors" icon="👨‍⚕️" sectionKey="about">
            <div style={{ display: "grid", gap: "1.75rem" }}>

                <div style={infoBanner}>
                    <span>ℹ️</span>
                    <span style={{ fontSize: "0.82rem", color: "#90e0ef" }}>
                        Manage the doctor / team member cards shown in the <strong>About Us</strong> section of the main website. Add a photo (optional — initials are shown if no photo).
                    </span>
                </div>

                {/* Add form */}
                <div style={formCard}>
                    <h3 style={formTitle}>Add Doctor / Team Member</h3>
                    <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.8rem", maxWidth: 520 }}>
                        <input value={name} onChange={(e) => handleNameChange(e.target.value)}
                            placeholder="Full name e.g. Dr. Mukund Sonawane" style={inputStyle} required />
                        <input value={role} onChange={(e) => setRole(e.target.value)}
                            placeholder="Role e.g. Chief Dentist & Dental Surgeon" style={inputStyle} required />
                        <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "0.6rem", alignItems: "start" }}>
                            <div>
                                <label style={{ fontSize: "0.78rem", color: theme.colors.muted, display: "block", marginBottom: "0.25rem" }}>Initials (avatar)</label>
                                <input value={initials} onChange={(e) => setInitials(e.target.value.toUpperCase())}
                                    maxLength={3} placeholder="MS" style={{ ...inputStyle, textAlign: "center", fontWeight: 900, fontSize: "1rem" }} />
                            </div>
                            <div>
                                <label style={{ fontSize: "0.78rem", color: theme.colors.muted, display: "block", marginBottom: "0.25rem" }}>Photo (optional)</label>
                                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                    <button type="button" style={pickerBtn} onClick={() => fileRef.current?.click()}>📁 Pick Photo</button>
                                    {photoName && <span style={{ fontSize: "0.73rem", color: "#68d391" }}>✅ {photoName}</span>}
                                    <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
                                        onChange={(e) => handlePhotoFile(e, setPhoto, setPhotoName)} />
                                </div>
                            </div>
                        </div>

                        {/* Preview */}
                        <div style={doctorPreview}>
                            <div style={avatarCircle(photo)}>
                                {photo ? (
                                    <img src={photo} alt="photo"
                                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                                ) : (
                                    <span style={{ fontWeight: 900, fontSize: "1.1rem" }}>{initials || "??"}</span>
                                )}
                            </div>
                            <div>
                                <div style={{ fontWeight: 700 }}>{name || "Doctor Name"}</div>
                                <div style={{ fontSize: "0.82rem", color: theme.colors.muted }}>{role || "Role / Speciality"}</div>
                            </div>
                        </div>
                        <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Member</button>
                    </form>
                </div>

                {/* Doctors list */}
                <div>
                    <h3 style={sectionLabel}>Team Members ({sorted.length})</h3>
                    {sorted.length === 0 ? (
                        <EmptyState icon="👨‍⚕️" text="No team members yet. Add a doctor above." />
                    ) : (
                        <div style={{ display: "grid", gap: "0.85rem" }}>
                            {sorted.map((doc) => (
                                <div key={doc.id} style={docCard}>
                                    {editing === doc.id ? (
                                        <div style={{ display: "grid", gap: "0.65rem" }}>
                                            <input value={eName} onChange={(e) => setEName(e.target.value)} style={inputStyle} placeholder="Full name" />
                                            <input value={eRole} onChange={(e) => setERole(e.target.value)} style={inputStyle} placeholder="Role/speciality" />
                                            <div style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "0.5rem", alignItems: "center" }}>
                                                <input value={eInit} onChange={(e) => setEInit(e.target.value.toUpperCase())} maxLength={3}
                                                    placeholder="Initials" style={{ ...inputStyle, textAlign: "center", fontWeight: 900 }} />
                                                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                                                    <button type="button" style={pickerBtn} onClick={() => eFileRef.current?.click()}>📁 Change Photo</button>
                                                    {ePhoto && <button type="button" style={{ ...pickerBtn, background: "rgba(229,62,62,0.1)", borderColor: "rgba(229,62,62,0.3)", color: "#fc8181" }} onClick={() => setEPhoto("")}>× Remove</button>}
                                                    <input ref={eFileRef} type="file" accept="image/*" style={{ display: "none" }}
                                                        onChange={(e) => handlePhotoFile(e, setEPhoto)} />
                                                </div>
                                            </div>
                                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                                <button style={{ ...primaryBtn, fontSize: "0.82rem", padding: "0.45rem 0.9rem" }} onClick={() => saveEdit(doc.id)}>Save</button>
                                                <button style={{ ...secondaryBtn, fontSize: "0.82rem" }} onClick={() => setEditing(null)}>Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div style={{ display: "flex", gap: "0.85rem", alignItems: "center" }}>
                                            <div style={avatarCircle(doc.photoUrl)}>
                                                {doc.photoUrl ? (
                                                    <img src={doc.photoUrl} alt={doc.name}
                                                        style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }}
                                                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                                                ) : (
                                                    <span style={{ fontWeight: 900 }}>{doc.initials}</span>
                                                )}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div style={{ fontWeight: 800, fontSize: "0.95rem" }}>{doc.name}</div>
                                                <div style={{ fontSize: "0.82rem", color: theme.colors.muted }}>{doc.role}</div>
                                            </div>
                                            <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                                                <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => startEdit(doc.id)}>✏️ Edit</button>
                                                {confirm === doc.id ? (
                                                    <>
                                                        <button style={{ ...dangerBtn, fontSize: "0.72rem" }} onClick={() => { removeDoctor(doc.id); setConfirm(null); }}>Confirm</button>
                                                        <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.72rem" }} onClick={() => setConfirm(null)}>Cancel</button>
                                                    </>
                                                ) : (
                                                    <button style={dangerBtn} onClick={() => setConfirm(doc.id)}>🗑 Remove</button>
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

const infoBanner: React.CSSProperties = {
    display: "flex", gap: "0.75rem", alignItems: "flex-start",
    padding: "0.85rem 1rem", borderRadius: 12,
    background: "rgba(0,180,216,0.09)", border: "1px solid rgba(0,180,216,0.22)"
};
const pickerBtn: React.CSSProperties = {
    padding: "0.4rem 0.75rem", borderRadius: 8, cursor: "pointer",
    background: "rgba(0,119,182,0.2)", border: "1px solid rgba(0,180,216,0.35)",
    color: theme.colors.accentLight, fontWeight: 700, fontSize: "0.8rem"
};
const doctorPreview: React.CSSProperties = {
    display: "flex", gap: "0.85rem", alignItems: "center",
    padding: "0.8rem 1rem", borderRadius: 12,
    background: "linear-gradient(135deg, rgba(2,62,138,0.3), rgba(0,180,216,0.15))",
    border: "1px solid rgba(0,180,216,0.25)"
};
const avatarCircle = (hasPhoto?: string): React.CSSProperties => ({
    width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
    background: hasPhoto ? "transparent" : "linear-gradient(135deg, #023E8A, #0077B6)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#fff", fontSize: "0.95rem", fontWeight: 900, overflow: "hidden",
    border: "2px solid rgba(0,180,216,0.4)"
});
const docCard: React.CSSProperties = {
    padding: "0.9rem 1.1rem", borderRadius: 12,
    background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.colors.shadowCard
};
