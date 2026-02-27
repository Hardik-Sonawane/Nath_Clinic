import React, { useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

export const ServicesPage = () => {
  const { content, addService, updateService, removeService } = useContent();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editT, setEditT] = useState("");
  const [editD, setEditD] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addService({ title: title.trim(), desc: desc.trim() });
    setTitle(""); setDesc("");
  };

  const startEdit = (id: string) => {
    const s = content.services.find((x) => x.id === id);
    if (!s) return;
    setEditing(id); setEditT(s.title); setEditD(s.desc);
  };
  const saveEdit = (id: string) => {
    if (!editT.trim()) return;
    updateService(id, { title: editT.trim(), desc: editD.trim() });
    setEditing(null);
  };

  return (
    <SectionGate title="Services" icon="🦷" sectionKey="services">
      <div style={{ display: "grid", gap: "1.75rem" }}>
        <div style={formCard}>
          <h3 style={formTitle}>Add Service</h3>
          <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.7rem", maxWidth: 520 }}>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Service name (e.g. Teeth Whitening)" style={inputStyle} required />
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)}
              placeholder="Short description of the service" rows={2}
              style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} />
            <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Service</button>
          </form>
        </div>

        <div>
          <h3 style={sectionLabel}>Services ({content.services.length})</h3>
          {content.services.length === 0 ? (
            <EmptyState icon="🦷" text="No services yet. Add your first service above." />
          ) : (
            <div style={{ display: "grid", gap: "0.75rem" }}>
              {content.services.map((svc) => (
                <div key={svc.id} style={svcCard}>
                  {editing === svc.id ? (
                    <div style={{ display: "grid", gap: "0.6rem" }}>
                      <input value={editT} onChange={(e) => setEditT(e.target.value)} style={inputStyle} placeholder="Service name" />
                      <textarea value={editD} onChange={(e) => setEditD(e.target.value)}
                        rows={2} style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} placeholder="Description" />
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button style={{ ...primaryBtn, fontSize: "0.8rem", padding: "0.45rem 0.9rem" }}
                          onClick={() => saveEdit(svc.id)}>Save</button>
                        <button style={{ ...secondaryBtn, fontSize: "0.8rem" }}
                          onClick={() => setEditing(null)}>Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>🦷 {svc.title}</div>
                        {svc.desc && <div style={{ fontSize: "0.82rem", color: theme.colors.muted, marginTop: "0.25rem", lineHeight: 1.5 }}>{svc.desc}</div>}
                      </div>
                      <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                        <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => startEdit(svc.id)}>✏️ Edit</button>
                        {confirm === svc.id ? (
                          <>
                            <button style={{ ...dangerBtn, fontSize: "0.75rem" }}
                              onClick={() => { removeService(svc.id); setConfirm(null); }}>Confirm</button>
                            <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.75rem" }}
                              onClick={() => setConfirm(null)}>Cancel</button>
                          </>
                        ) : (
                          <button style={dangerBtn} onClick={() => setConfirm(svc.id)}>🗑</button>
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

const svcCard: React.CSSProperties = {
  padding: "0.85rem 1.1rem", borderRadius: 12,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  boxShadow: theme.colors.shadowCard
};
