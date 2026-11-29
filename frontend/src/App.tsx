import { Route, Routes } from "react-router";
import AuthGate from "./features/auth/AuthGate";
import AuthLayout from "./layouts/AuthLayout";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route element={<AuthLayout />}>
        <Route path="/auth" element="Login" />
        <Route path="/auth/register" element="Register" />
      </Route>

      {/* Protected */}
      <Route element={<AuthGate />}>
        <Route index element="Home" />
      </Route>
    </Routes>
  )
}