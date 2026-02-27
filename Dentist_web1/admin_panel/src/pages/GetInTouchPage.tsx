import React, { useState } from "react";
import { EmptyState, SectionGate } from "../components/PageShared";
import { useContent } from "../context/ContentContext";
import { dangerBtn, formCard, formTitle, inputStyle, primaryBtn, secondaryBtn, sectionLabel } from "../styles/pageShared";
import { theme } from "../styles/theme";

type Tab = "contact" | "faq";

export const GetInTouchPage = () => {
  const [tab, setTab] = useState<Tab>("contact");
  return (
    <SectionGate title="Get In Touch" icon="📞" sectionKey="getInTouch">
      <div style={{ display: "grid", gap: "1.5rem" }}>
        <div style={tabBar}>
          {(["contact", "faq"] as Tab[]).map((t) => (
            <button key={t} style={tabBtn(tab === t)} onClick={() => setTab(t)}>
              {t === "contact" ? "📋 Contact Info" : "❓ FAQ Manager"}
            </button>
          ))}
        </div>
        {tab === "contact" ? <ContactTab /> : <FaqTab />}
      </div>
    </SectionGate>
  );
};

const ContactTab = () => {
  const { content, updateContact } = useContent();
  const c = content.contact;
  const [form, setForm] = useState({
    clinicName: c.clinicName, address: c.address,
    phonePrimary: c.phonePrimary, phoneSecondary: c.phoneSecondary ?? "",
    email: c.email ?? "", googleMapsUrl: c.googleMapsUrl ?? "", openingHours: c.openingHours ?? ""
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateContact(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const field = (label: string, key: keyof typeof form, placeholder: string, type = "text") => (
    <label style={{ display: "grid", gap: "0.3rem" }}>
      <span style={{ fontSize: "0.78rem", color: theme.colors.muted, fontWeight: 600 }}>{label}</span>
      <input type={type} value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        placeholder={placeholder} style={inputStyle} />
    </label>
  );

  return (
    <div style={formCard}>
      <h3 style={formTitle}>Clinic Contact Details</h3>
      <form onSubmit={handleSave} style={{ display: "grid", gap: "0.8rem", maxWidth: 560 }}>
        {field("Clinic Name", "clinicName", "Nath Dental Care")}
        {field("Address", "address", "Paithan Road, Shevgaon")}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
          {field("Primary Phone", "phonePrimary", "9000000000")}
          {field("Secondary Phone (optional)", "phoneSecondary", "+91 XXXXX XXXXX")}
        </div>
        {field("Email", "email", "nath@dentist.com", "email")}
        {field("Google Maps URL", "googleMapsUrl", "https://maps.google.com/...")}
        {field("Opening Hours", "openingHours", "Mon – Sat: 9 AM – 7 PM")}
        <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>
          {saved ? "✅ Saved!" : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

const FaqTab = () => {
  const { content, addFaq, updateFaq, removeFaq } = useContent();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");
  const [confirm, setConfirm] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    addFaq({ question: question.trim(), answer: answer.trim() });
    setQuestion(""); setAnswer("");
  };

  const startEdit = (id: string) => {
    const f = content.faq.find((x) => x.id === id);
    if (!f) return;
    setEditing(id); setEditQ(f.question); setEditA(f.answer);
  };

  const saveEdit = (id: string) => {
    if (!editQ.trim() || !editA.trim()) return;
    updateFaq(id, { question: editQ.trim(), answer: editA.trim() });
    setEditing(null);
  };

  const sorted = [...content.faq].sort((a, b) => a.order - b.order);

  return (
    <div style={{ display: "grid", gap: "1.5rem" }}>
      <div style={formCard}>
        <h3 style={formTitle}>Add FAQ Item</h3>
        <form onSubmit={handleAdd} style={{ display: "grid", gap: "0.7rem", maxWidth: 560 }}>
          <input value={question} onChange={(e) => setQuestion(e.target.value)}
            placeholder="Question (e.g. How do I book an appointment?)" style={inputStyle} required />
          <textarea value={answer} onChange={(e) => setAnswer(e.target.value)}
            placeholder="Answer — be clear and helpful" rows={3}
            style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} required />
          <button type="submit" style={{ ...primaryBtn, width: "fit-content" }}>+ Add Question</button>
        </form>
      </div>

      <div>
        <h3 style={sectionLabel}>FAQ Items ({content.faq.length})</h3>
        {sorted.length === 0 ? (
          <EmptyState icon="❓" text="No FAQ items yet. Add your first question above." />
        ) : (
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {sorted.map((f) => (
              <div key={f.id} style={faqCard}>
                {editing === f.id ? (
                  <div style={{ display: "grid", gap: "0.6rem" }}>
                    <input value={editQ} onChange={(e) => setEditQ(e.target.value)} style={inputStyle} placeholder="Question" />
                    <textarea value={editA} onChange={(e) => setEditA(e.target.value)}
                      rows={3} style={{ ...inputStyle, resize: "vertical" } as React.CSSProperties} placeholder="Answer" />
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button style={{ ...primaryBtn, fontSize: "0.8rem", padding: "0.45rem 0.9rem" }}
                        onClick={() => saveEdit(f.id)}>Save</button>
                      <button style={{ ...secondaryBtn, fontSize: "0.8rem" }}
                        onClick={() => setEditing(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: "0.92rem", marginBottom: "0.3rem" }}>Q: {f.question}</div>
                      <div style={{ fontSize: "0.83rem", color: theme.colors.muted, lineHeight: 1.55 }}>A: {f.answer}</div>
                    </div>
                    <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
                      <button style={{ ...secondaryBtn, fontSize: "0.78rem" }} onClick={() => startEdit(f.id)}>✏️ Edit</button>
                      {confirm === f.id ? (
                        <>
                          <button style={{ ...dangerBtn, fontSize: "0.75rem" }}
                            onClick={() => { removeFaq(f.id); setConfirm(null); }}>Confirm</button>
                          <button style={{ ...dangerBtn, background: "rgba(255,255,255,0.08)", color: "#eef6ff", fontSize: "0.75rem" }}
                            onClick={() => setConfirm(null)}>Cancel</button>
                        </>
                      ) : (
                        <button style={dangerBtn} onClick={() => setConfirm(f.id)}>🗑</button>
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
const faqCard: React.CSSProperties = {
  padding: "1rem 1.2rem", borderRadius: 12,
  background: theme.colors.surface, border: `1px solid ${theme.colors.border}`,
  boxShadow: theme.colors.shadowCard
};
