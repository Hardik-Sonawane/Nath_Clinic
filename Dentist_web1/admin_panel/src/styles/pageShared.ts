/**
 * Shared style primitives used across all dashboard section pages.
 * Extracted to a dedicated module to avoid circular-import issues.
 */
import { theme } from "../styles/theme";

export const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.65rem 0.8rem",
    borderRadius: 10,
    border: `1px solid ${theme.colors.border}`,
    background: "rgba(7,17,31,0.75)",
    color: theme.colors.text,
    fontSize: "0.9rem",
    outline: "none"
};

export const primaryBtn: React.CSSProperties = {
    padding: "0.65rem 1.1rem",
    borderRadius: 999,
    border: "none",
    background: theme.colors.gradientMain,
    color: "#fff",
    fontWeight: 700,
    fontSize: "0.88rem",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(0,119,182,0.35)"
};

export const dangerBtn: React.CSSProperties = {
    padding: "0.4rem 0.75rem",
    borderRadius: 999,
    border: "none",
    background: "rgba(229,62,62,0.14)",
    color: "#fc8181",
    fontWeight: 700,
    fontSize: "0.8rem",
    cursor: "pointer"
};

export const secondaryBtn: React.CSSProperties = {
    padding: "0.45rem 0.85rem",
    borderRadius: 999,
    border: `1px solid ${theme.colors.border}`,
    background: "rgba(255,255,255,0.04)",
    color: theme.colors.text,
    fontWeight: 600,
    fontSize: "0.8rem",
    cursor: "pointer"
};

export const formCard: React.CSSProperties = {
    padding: "1.25rem 1.5rem",
    borderRadius: 14,
    background: theme.colors.surface,
    border: `1px solid ${theme.colors.border}`,
    boxShadow: theme.colors.shadowCard
};

export const formTitle: React.CSSProperties = {
    margin: "0 0 1rem",
    fontSize: "1rem",
    fontWeight: 800
};

export const sectionLabel: React.CSSProperties = {
    margin: "0 0 0.85rem",
    fontSize: "0.88rem",
    fontWeight: 700,
    color: theme.colors.muted,
    textTransform: "uppercase",
    letterSpacing: "0.05em"
};
