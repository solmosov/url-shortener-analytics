import { createContext } from "react";

type AuthContextType = {
  isAuth: boolean;
  login: (token?: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);
