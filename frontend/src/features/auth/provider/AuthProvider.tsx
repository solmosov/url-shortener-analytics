import { tokenStorage } from "@/api/tokenStorage";
import { Box, CircularProgress } from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { onUnauthorized } from "../../../api/authEvents";
import { useMeQuery } from "../api/auth";
import { AuthContext } from "../context/AuthContext";
import { restoreSession } from "@/api/client";


export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => tokenStorage.get());
  const [isRestoring, setIsRestoring] = useState(true);
  const meQuery = useMeQuery(token);

  useEffect(() => {
    restoreSession().finally(() => {
      setToken(tokenStorage.get());
      setIsRestoring(false);
    });
  }, []);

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

  if (isRestoring) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
        }}
      >
        <CircularProgress aria-label="Loading" />
      </Box>
    );
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}