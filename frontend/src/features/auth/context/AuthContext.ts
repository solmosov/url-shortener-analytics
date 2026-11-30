import { createContext } from "react";
import type { User } from "../types";

export type AuthContextType = {
  isAuth: boolean;
  token: string | null;
  user: User | null;
  isUserLoading: boolean;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);
