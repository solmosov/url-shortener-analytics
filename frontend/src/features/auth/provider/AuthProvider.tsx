import { tokenStorage } from "@/api/tokenStorage";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { onUnauthorized } from "../../../api/authEvents";
import { useMeQuery } from "../api/auth";
import { AuthContext } from "../context/AuthContext";


export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => tokenStorage.get());
  const meQuery = useMeQuery(token);

  const login = useCallback((newToken: string) => {
    tokenStorage.set(newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setToken(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => onUnauthorized(logout), [logout]);

  const value = useMemo(
    () => ({
      isAuth: !!token,
      token,
      user: meQuery.data ?? null,
      isUserLoading: !!token && meQuery.isPending,
      login,
      logout,
    }),
    [token, meQuery.data, meQuery.isPending, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}