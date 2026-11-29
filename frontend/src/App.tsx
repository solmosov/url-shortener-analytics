import { Route, Routes } from "react-router";
import AuthGate from "./features/auth/AuthGate";
import AuthLayout from "./layouts/AuthLayout";
import LoginPage from "./pages/auth/login-page";
import RegisterPage from "./pages/auth/register-page";
import HomePage from "./pages/dashboard/home";
import DashboardLayout from "./layouts/DashboardLayout";
import "./App.css";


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
        </Route>
      </Route>
    </Routes>
  )
}
