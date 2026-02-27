import React, { useRef, useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

// ── Tab bar helper (reused in this file) ──────────────────────
type GTab = "images" | "stats";

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Images stored as /assets/... are served by the Next.js frontend (port 3000),
 * NOT the admin panel (port 5174). Prefix them so <img> tags work in admin panel.
 */
const FRONTEND = "http://localhost:3000";
function toDisplayUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith("/assets/")) return `${FRONTEND}${url}`;
  return url;
}

export const GalleryPage = () => {
  const [tab, setTab] = useState<GTab>("images");
  return (
    <SectionGate title="Gallery" icon="🖼️" sectionKey="gallery">
      <div style={{ display: "grid", gap: "1.5rem" }}>
        <div style={tabBar}>
          {(["images", "stats"] as GTab[]).map((t) => (
            <button key={t} style={tabBtn(tab === t)} onClick={() => setTab(t)}>
              {t === "images" ? "🖼️ Gallery Images" : "📊 Stat Boxes"}
            </button>
          ))}
        </div>
        {tab === "images" ? <ImagesTab /> : <StatsTab />}
      </div>
    </SectionGate>
  );
};

// ── Images Tab ─────────────────────────────────────────────────
const ImagesTab = () => {
  const { content, addGalleryItem, removeGalleryItem } = useContent();
  const [title, setTitle] = useState("");
  const [dataUrl, setDataUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [altText, setAltText] = useState("");
  const [isFile, setIsFile] = useState(false);
  const [confirm, setConfirm] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const b64 = await readAsDataUrl(file);
    setDataUrl(b64); setFileName(file.name); setIsFile(true);
    if (!altText) setAltText(file.name.replace(/\.[^.]+$/, ""));
    if (!title) setTitle(file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dataUrl.trim()) return;
    addGalleryItem({ title: title.trim(), imageUrl: dataUrl, altText: altText.trim() || title.trim() });
    setTitle(""); setDataUrl(""); setFileName(""); setAltText(""); setIsFile(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={infoBanner}>
        <span>ℹ️</span>
        <span style={{ fontSize: "0.82rem", color: "#90e0ef" }}>
          <strong>How it works:</strong> Pick a photo from your computer → shows instantly in admin → saves and updates the Gallery section on the main website when both servers are running.
        </span>
      </div>
      <div style={formCard}>
        <h3 style={formTitle}>Add New Image</h3>
        <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.8rem", maxWidth: 520 }}>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
            <button type="button" style={uploadBtn} onClick={() => fileRef.current?.click()}>📁 Pick Photo from Computer</button>
            {isFile && <span style={{ fontSize: "0.78rem", color: "#68d391", fontWeight: 600 }}>✅ {fileName}</span>}
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ flex: 1, height: 1, background: theme.colors.border }} />
            <span style={{ fontSize: "0.75rem", color: theme.colors.muted }}>OR paste a URL</span>
            <span style={{ flex: 1, height: 1, background: theme.colors.border }} />
          </div>
          <input value={isFile ? "" : dataUrl}
            onChange={(e) => { setDataUrl(e.target.value); setIsFile(false); setFileName(""); }}
            placeholder="/assets/gallery/photo.jpg or https://…"
            style={{ ...inputStyle, opacity: isFile ? 0.5 : 1 }} disabled={isFile} />
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Image title" style={inputStyle} required />
          <input value={altText} onChange={(e) => setAltText(e.target.value)} placeholder="Alt text (optional)" style={inputStyle} />
          {dataUrl && (
            <img src={toDisplayUrl(dataUrl)} alt="Preview"
              style={{ maxHeight: 140, maxWidth: "100%", borderRadius: 8, objectFit: "cover", border: `1px solid ${theme.colors.border}` }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
          )}
          <button type="submit" style={{ ...primaryBtn, width: "fit-content" }} disabled={!title.trim() || !dataUrl.trim()}>+ Add Image</button>
        </form>
      </div>
      <div>
        <h3 style={sectionLabel}>Gallery Items ({content.gallery.length})</h3>
        {content.gallery.length === 0 ? (
          <EmptyState icon="🖼️" text="No gallery images yet. Add one above." />
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "0.85rem" }}>
            {content.gallery.map((item) => (
              <div key={item.id} style={galleryCard}>
                <div style={{ position: "relative", height: 120, background: "rgba(0,0,0,0.3)" }}>
                  <img src={toDisplayUrl(item.imageUrl)} alt={item.altText}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                  <div style={{ position: "absolute", bottom: "0.4rem", right: "0.4rem" }}>
                    {confirm === item.id ? (
                      <div style={{ display: "flex", gap: "0.3rem" }}>
                        <button style={{ ...dangerBtn, fontSize: "0.7rem" }} onClick={() => { removeGalleryItem(item.id); setConfirm(null); }}>Confirm</button>
                        <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.1)", color: "#eef6ff", fontSize: "0.7rem" }} onClick={() => setConfirm(null)}>Cancel</button>
                      </div>
                    ) : (
                      <button style={{ ...dangerBtn, fontSize: "0.73rem" }} onClick={() => setConfirm(item.id)}>🗑</button>
                    )}
                  </div>
                </div>
                <div style={{ padding: "0.5rem 0.65rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.82rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</div>
                  <div style={{ fontSize: "0.65rem", color: theme.colors.muted }}>{item.imageUrl.startsWith("data:") ? "📎 Uploaded" : item.imageUrl}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ── Stats Tab ──────────────────────────────────────────────────
const ICON_OPTIONS = ["👥", "😁", "🏆", "⭐", "❤️", "💉", "🦷", "🎖️", "🔬", "🧑‍⚕️"];

const StatsTab = () => {
  const { content, addGalleryStat, updateGalleryStat, removeGalleryStat } = useContent();
  const [icon, setIcon] = useState("👥");
  const [value, setValue] = useState("");
  const [label, setLabel] = useState("");
  const [desc, setDesc] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [eIcon, setEIcon] = useState(""); const [eValue, setEValue] = useState("");
  const [eLabel, setELabel] = useState(""); const [eDesc, setEDesc] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);

  const sorted = [...content.galleryStats].sort((a, b) => a.order - b.order);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || !label.trim()) return;
    addGalleryStat({ icon, value: value.trim(), label: label.trim(), desc: desc.trim() });
    setValue(""); setLabel(""); setDesc(""); setIcon("👥");
  };

  const startEdit = (id: string) => {
    const s = content.galleryStats.find((x) => x.id === id);
    if (!s) return;
    setEditing(id); setEIcon(s.icon); setEValue(s.value); setELabel(s.label); setEDesc(s.desc);
  };

  const saveEdit = (id: string) => {
    if (!eValue.trim() || !eLabel.trim()) return;
    updateGalleryStat(id, { icon: eIcon, value: eValue.trim(), label: eLabel.trim(), desc: eDesc.trim() });
    setEditing(null);
  };

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={infoBanner}>
        <span>📊</span>
        <span style={{ fontSize: "0.82rem", color: "#90e0ef" }}>
          These are the <strong>4 stat boxes</strong> shown in both the Gallery and About Us sections (e.g. "14,000+ Patients Served"). You can edit, add or remove them from here.
        </span>
      </div>

      {/* Add form */}
      <div style={formCard}>
        <h3 style={formTitle}>Add Stat Box</h3>
        <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.75rem", maxWidth: 520 }}>
          <div>
            <label style={{ fontSize: "0.78rem", color: theme.colors.muted, display: "block", marginBottom: "0.35rem" }}>Icon</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {ICON_OPTIONS.map((ic) => (
                <button type="button" key={ic} onClick={() => setIcon(ic)}
                  style={{
                    fontSize: "1.3rem", background: ic === icon ? "rgba(0,180,216,0.2)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${ic === icon ? "rgba(0,180,216,0.5)" : theme.colors.border}`,
                    borderRadius: 8, padding: "0.3rem 0.5rem", cursor: "pointer", transition: "all 0.15s"
                  }}>
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "0.6rem" }}>
            <div>
              <label style={{ fontSize: "0.78rem", color: theme.colors.muted, display: "block", marginBottom: "0.25rem" }}>Value</label>
              <input value={value} onChange={(e) => setValue(e.target.value)} placeholder='e.g. "14,000+"' style={inputStyle} required />
            </div>
            <div>
              <label style={{ fontSize: "0.78rem", color: theme.colors.muted, display: "block", marginBottom: "0.25rem" }}>Label</label>
              <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder='e.g. "Patients Served"' style={inputStyle} required />
            </div>
          </div>
          <input value={desc} onChange={(e) => setDesc(e.target.value)}
            placeholder='Sub-description e.g. "Across Nath Dental Care"' style={inputStyle} />
          {/* Live preview */}
          {(value || label) && (
            <div style={statPreview}>
              <span style={{ fontSize: "1.6rem" }}>{icon}</span>
              <div>
                <div style={{ fontWeight: 900, fontSize: "1.2rem", color: "#00B4D8" }}>{value || "—"}</div>
                <div style={{ fontWeight: 700, fontSize: "0.85rem" }}>{label || "—"}</div>
                {desc && <div style={{ fontSize: "0.75rem", color: theme.colors.muted }}>{desc}</div>}
              </div>
            </div>
          )}
          <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Stat</button>
        </form>
      </div>

      {/* Existing stats */}
      <div>
        <h3 style={sectionLabel}>Stat Boxes ({sorted.length})</h3>
        {sorted.length === 0 ? (
          <EmptyState icon="📊" text="No stat boxes yet. Add one above." />
        ) : (
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {sorted.map((s) => (
              <div key={s.id} style={statCard}>
                {editing === s.id ? (
                  <div style={{ display: "grid", gap: "0.6rem" }}>
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      {ICON_OPTIONS.map((ic) => (
                        <button type="button" key={ic} onClick={() => setEIcon(ic)}
                          style={{
                            fontSize: "1.2rem", background: ic === eIcon ? "rgba(0,180,216,0.2)" : "rgba(255,255,255,0.05)",
                            border: `1px solid ${ic === eIcon ? "rgba(0,180,216,0.4)" : theme.colors.border}`,
                            borderRadius: 8, padding: "0.25rem 0.4rem", cursor: "pointer"
                          }}>
                          {ic}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "0.5rem" }}>
                      <input value={eValue} onChange={(e) => setEValue(e.target.value)} style={inputStyle} placeholder="Value" />
                      <input value={eLabel} onChange={(e) => setELabel(e.target.value)} style={inputStyle} placeholder="Label" />
                    </div>
                    <input value={eDesc} onChange={(e) => setEDesc(e.target.value)} style={inputStyle} placeholder="Description" />
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button style={{ ...primaryBtn, padding: "0.45rem 0.9rem", fontSize: "0.82rem" }} onClick={() => saveEdit(s.id)}>Save</button>
                      <button style={{ ...secondaryBtn, fontSize: "0.82rem" }} onClick={() => setEditing(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                    <span style={{ fontSize: "1.8rem", flexShrink: 0 }}>{s.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "baseline" }}>
                        <span style={{ fontWeight: 900, fontSize: "1.15rem", color: "#00B4D8" }}>{s.value}</span>
                        <span style={{ fontWeight: 700, fontSize: "0.88rem" }}>{s.label}</span>
                      </div>
                      {s.desc && <div style={{ fontSize: "0.76rem", color: theme.colors.muted }}>{s.desc}</div>}
                    </div>
                    <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                      <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => startEdit(s.id)}>✏️ Edit</button>
                      {confirm === s.id ? (
                        <>
                          <button style={{ ...dangerBtn, fontSize: "0.72rem" }} onClick={() => { removeGalleryStat(s.id); setConfirm(null); }}>Confirm</button>
                          <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.72rem" }} onClick={() => setConfirm(null)}>Cancel</button>
                        </>
                      ) : (
                        <button style={dangerBtn} onClick={() => setConfirm(s.id)}>🗑</button>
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
  );
};

/* ── Styles ── */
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
const infoBanner: React.CSSProperties = {
  display: "flex", gap: "0.75rem", alignItems: "flex-start",
  padding: "0.85rem 1rem", borderRadius: 12,
  background: "rgba(0,180,216,0.09)", border: "1px solid rgba(0,180,216,0.22)"
};
const uploadBtn: React.CSSProperties = {
  padding: "0.6rem 1rem", borderRadius: 10, cursor: "pointer",
  background: "rgba(0,119,182,0.2)", border: "1px solid rgba(0,180,216,0.35)",
  color: theme.colors.accentLight, fontWeight: 700, fontSize: "0.88rem"
};
const galleryCard: React.CSSProperties = {
  borderRadius: 10, overflow: "hidden",
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`
};
const statPreview: React.CSSProperties = {
  display: "flex", gap: "0.75rem", alignItems: "center",
  padding: "0.85rem 1.1rem", borderRadius: 12,
  background: "linear-gradient(135deg, rgba(2,62,138,0.35), rgba(0,180,216,0.18))",
  border: "1px solid rgba(0,180,216,0.28)"
};
const statCard: React.CSSProperties = {
  padding: "0.85rem 1.1rem", borderRadius: 12,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  boxShadow: theme.colors.shadowCard
};
