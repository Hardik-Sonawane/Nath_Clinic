/**
 * Shared UI components used across all dashboard section pages.
 */
import { canAccess, type SectionKey } from "../config/permissions";
import { useAuth } from "../context/AuthContext";
import { theme } from "../styles/theme";

export function SectionGate({
    title, icon, sectionKey, children
}: {
    title: string;
    icon?: string;
    sectionKey: SectionKey;
    children: React.ReactNode;
}) {
    const { state } = useAuth();
    if (state.status !== "authenticated") return null;
    const allowed = canAccess(state.user.role, sectionKey);

    return (
        <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
                {icon && <span style={{ fontSize: "1.4rem" }}>{icon}</span>}
                <h2 style={{ margin: 0, fontSize: "1.3rem", fontWeight: 900 }}>{title}</h2>
            </div>
            {!allowed ? (
                <div style={permissionDenied}>
                    <span style={{ fontSize: "2rem" }}>🚫</span>
                    <div style={{ fontWeight: 700, fontSize: "1rem" }}>Access Restricted</div>
                    <div style={{ color: theme.colors.muted, fontSize: "0.88rem" }}>
                        Your role does not have permission to manage this section.
                    </div>
                </div>
            ) : children}
        </div>
    );
}

export function EmptyState({ icon, text }: { icon: string; text: string }) {
    return (
        <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
            padding: "2.5rem", borderRadius: 14, border: `1px dashed ${theme.colors.border}`,
            background: "rgba(255,255,255,0.02)", color: theme.colors.muted, textAlign: "center"
        }}>
            <span style={{ fontSize: "2rem" }}>{icon}</span>
            <span style={{ fontSize: "0.9rem" }}>{text}</span>
        </div>
    );
}

const permissionDenied: React.CSSProperties = {
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: "0.5rem", textAlign: "center",
    padding: "2.5rem", borderRadius: 14,
    background: "rgba(229,62,62,0.06)", border: "1px solid rgba(229,62,62,0.20)"
};
