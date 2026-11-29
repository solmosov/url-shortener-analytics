import { useState, type ReactNode } from "react";
import { AuthContext } from "../context/AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuth, setIsAuth] = useState(
    () => localStorage.getItem("auth") === "true"
  );

  const login = (token?: string) => {
    localStorage.setItem("auth", "true");
    if (token) {
      localStorage.setItem("token", token);
    }
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("token");
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider value={{ isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
