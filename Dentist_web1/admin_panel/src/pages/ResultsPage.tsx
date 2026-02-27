import React, { useRef, useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Images in /assets/ are served by the frontend (port 3000), not the admin panel. */
const FRONTEND = "http://localhost:3000";
function toDisplayUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith("/assets/")) return `${FRONTEND}${url}`;
  return url;
}


/* ── Image picker sub-component ── */
function ImagePicker({
  label, value, onChange
}: {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const b64 = await readAsDataUrl(file);
    setName(file.name);
    onChange(b64);
  };

  return (
    <div style={{ display: "grid", gap: "0.35rem" }}>
      <label style={{ fontSize: "0.78rem", color: theme.colors.muted, fontWeight: 600 }}>{label}</label>
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <button type="button" style={pickerBtn} onClick={() => ref.current?.click()}>
          📁 Pick Photo
        </button>
        {name && <span style={{ fontSize: "0.73rem", color: "#68d391", fontWeight: 600 }}>✅ {name}</span>}
        <input ref={ref} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
      </div>
      {/* OR URL */}
      <input
        value={value.startsWith("data:") ? "" : value}
        onChange={(e) => { setName(""); onChange(e.target.value); }}
        disabled={value.startsWith("data:")}
        placeholder="Or paste URL (e.g. /assets/results/photo.jpg)"
        style={{ ...inputStyle, fontSize: "0.82rem", opacity: value.startsWith("data:") ? 0.5 : 1 }}
      />
      {value && (
        <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
          <img src={toDisplayUrl(value)} alt={label}
            style={{ height: 80, width: "100%", objectFit: "cover", borderRadius: 8 }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
        </div>
      )}
      {value && (
        <button type="button" style={{ ...pickerBtn, background: "rgba(229,62,62,0.12)", borderColor: "rgba(229,62,62,0.3)", color: "#fc8181", fontSize: "0.72rem" }}
          onClick={() => { setName(""); onChange(""); }}>
          × Remove image
        </button>
      )}
    </div>
  );
}

export const ResultsPage = () => {
  const { content, addResult, removeResult } = useContent();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [beforeUrl, setBeforeUrl] = useState("");
  const [afterUrl, setAfterUrl] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addResult({
      title: title.trim(), desc: desc.trim(),
      beforeImageUrl: beforeUrl || undefined,
      afterImageUrl: afterUrl || undefined
    });
    setTitle(""); setDesc(""); setBeforeUrl(""); setAfterUrl("");
  };

  return (
    <SectionGate title="Our Results" icon="✅" sectionKey="results">
      <div style={{ display: "grid", gap: "1.75rem" }}>

        {/* Info banner */}
        <div style={infoBanner}>
          <span style={{ fontSize: "1.2rem" }}>ℹ️</span>
          <span style={{ fontSize: "0.82rem", color: "#90e0ef" }}>
            <strong>How it works:</strong> Pick before & after photos from your computer → they show instantly. When saved, they automatically update the Results section on the main website.
          </span>
        </div>

        {/* Add form */}
        <div style={formCard}>
          <h3 style={formTitle}>Add New Result</h3>
          <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.9rem", maxWidth: 620 }}>
            <input value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Case title (e.g. Smile Makeover – Patient A)" style={inputStyle} required />
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)}
              placeholder="Short description of the treatment and outcome"
              rows={2} style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <ImagePicker label="Before Photo" value={beforeUrl} onChange={setBeforeUrl} />
              <ImagePicker label="After Photo" value={afterUrl} onChange={setAfterUrl} />
            </div>

            <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Result</button>
          </form>
        </div>

        {/* List */}
        <div>
          <h3 style={sectionLabel}>Results ({content.results.length})</h3>
          {content.results.length === 0 ? (
            <EmptyState icon="✅" text="No results yet. Add your first treatment result above." />
          ) : (
            <div style={{ display: "grid", gap: "1rem" }}>
              {content.results.map((item) => (
                <div key={item.id} style={resultCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: "0.95rem" }}>{item.title}</div>
                      {item.desc && <div style={{ fontSize: "0.83rem", color: theme.colors.muted, marginTop: "0.25rem", lineHeight: 1.5 }}>{item.desc}</div>}
                    </div>
                    {confirm === item.id ? (
                      <div style={{ display: "flex", gap: "0.35rem", flexShrink: 0 }}>
                        <button style={{ ...dangerBtn, fontSize: "0.72rem" }}
                          onClick={() => { removeResult(item.id); setConfirm(null); }}>Confirm</button>
                        <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.72rem" }}
                          onClick={() => setConfirm(null)}>Cancel</button>
                      </div>
                    ) : (
                      <button style={{ ...dangerBtn, flexShrink: 0 }} onClick={() => setConfirm(item.id)}>🗑 Delete</button>
                    )}
                  </div>
                  {(item.beforeImageUrl || item.afterImageUrl) && (
                    <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem" }}>
                      {item.beforeImageUrl && (
                        <div style={bafBox}>
                          <img src={toDisplayUrl(item.beforeImageUrl)} alt="Before"
                            style={{ width: "100%", height: 100, objectFit: "cover" }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                          <div style={caption}>Before</div>
                        </div>
                      )}
                      {item.afterImageUrl && (
                        <div style={bafBox}>
                          <img src={toDisplayUrl(item.afterImageUrl)} alt="After"
                            style={{ width: "100%", height: 100, objectFit: "cover" }}
                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                          <div style={{ ...caption, color: "#68d391" }}>After</div>
                        </div>
                      )}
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
  color: theme.colors.accentLight, fontWeight: 700, fontSize: "0.8rem", flexShrink: 0
};
const resultCard: React.CSSProperties = {
  padding: "1rem 1.2rem", borderRadius: 14,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  boxShadow: theme.colors.shadowCard
};
const bafBox: React.CSSProperties = {
  flex: 1, minWidth: 0, borderRadius: 10, overflow: "hidden",
  background: "rgba(0,0,0,0.3)", border: `1px solid ${theme.colors.border}`
};
const caption: React.CSSProperties = {
  textAlign: "center", fontSize: "0.72rem", fontWeight: 700, color: theme.colors.muted, padding: "0.2rem"
};
