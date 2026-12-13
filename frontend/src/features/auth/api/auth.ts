import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import type { User } from "../types";
import { apiRequest } from "@/api/client";
import useAuth from "../hooks/useAuth";

export type LoginPayload = {
  username: string;
  password: string;
};

export type RegisterPayload = {
  full_name: string;
  username: string;
  password: string;
};

export type AuthResponse = {
  access_token: string;
};

export const authKeys = {
  me: ["auth", "me"] as const,
};

export const authApi = {
  login: (payload: LoginPayload) =>
    apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: payload,
      auth: false,
    }),
  register: (payload: RegisterPayload) =>
    apiRequest<AuthResponse>("/auth/register", {
      method: "POST",
      body: payload,
      auth: false,
    }),
  logout: () => apiRequest<null>("/auth/logout", { method: "POST", auth: false }),
  me: () => apiRequest<User>("/users/me"),
};

export function useMeQuery(token: string | null) {
  return useQuery({
    queryKey: authKeys.me,
    queryFn: () => authApi.me(),
    enabled: !!token,
    retry: false,
  });
}

export function useLoginMutation() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      login(data.access_token);
      navigate("/", { replace: true });
    },
  });
}

export function useRegisterMutation() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      login(data.access_token);
      navigate("/", { replace: true });
    },
  });
}

export function useLogoutMutation() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => {
      logout();
      navigate("/auth", { replace: true });
    },
  });
}