import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { AboutPage } from "./pages/AboutPage";
import {
  AppointmentsPage,
  DashboardHome,
  GalleryPage,
  GetInTouchPage,
  OffersPage,
  ResultsPage,
  ServicesPage
} from "./pages/DashboardHome";
import { LoginPage } from "./pages/LoginPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";

export const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<ProtectedRoute><DashboardLayout><DashboardHome /></DashboardLayout></ProtectedRoute>} />
      <Route path="/appointments" element={<ProtectedRoute><DashboardLayout><AppointmentsPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/gallery" element={<ProtectedRoute><DashboardLayout><GalleryPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/offers" element={<ProtectedRoute><DashboardLayout><OffersPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/get-in-touch" element={<ProtectedRoute><DashboardLayout><GetInTouchPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/results" element={<ProtectedRoute><DashboardLayout><ResultsPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/services" element={<ProtectedRoute><DashboardLayout><ServicesPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/about" element={<ProtectedRoute><DashboardLayout><AboutPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="/testimonials" element={<ProtectedRoute><DashboardLayout><TestimonialsPage /></DashboardLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
