import { Route, Routes } from "react-router";
import "./App.css";
import AuthGate from "./features/auth/AuthGate";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import LoginPage from "./pages/auth/login-page";
import RegisterPage from "./pages/auth/register-page";
import AnalyticsPage from "./pages/dashboard/analytics";
import HomePage from "./pages/dashboard/home";
import LinksPage from "./pages/dashboard/links";
import QrCodesPage from "./pages/dashboard/qrCodes";
import SettingsPage from "./pages/dashboard/settings";
import NotificationsPage from "./pages/dashboard/notifications";


export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<AuthLayout />}>
        <Route path="/auth" element={<LoginPage />} />
        <Route path="/auth/register" element={<RegisterPage />} />
      </Route>

      {/* Protected */}
      <Route element={<AuthGate />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/links" element={<LinksPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/qr-codes" element={<QrCodesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
