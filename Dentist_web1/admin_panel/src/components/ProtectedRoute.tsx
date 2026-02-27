import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types/auth";

export function ProtectedRoute({
  children,
  allowedRoles
}: {
  children: ReactNode;
  allowedRoles?: Role[];
}) {
  const { state } = useAuth();

  if (state.status === "loading") {
    return (
      <div style={{ padding: "2rem", color: "#eef6ff" }}>
        Loading...
      </div>
    );
  }

  if (state.status !== "authenticated") {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(state.user.role)) {
    return (
      <div style={{ padding: "2rem", color: "#eef6ff" }}>
        Not authorized.
      </div>
    );
  }

  return <>{children}</>;
}

