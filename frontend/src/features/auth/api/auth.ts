import { apiRequest } from "@/api/client";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";

export type LoginPayload = {
  username: string;
  password: string;
};

export type LoginResponse = {
  token_type: string;
  access_token: string;
};

export const authApi = {
  login: (payload: LoginPayload) =>
    apiRequest<LoginResponse>("/auth/login", { method: "POST", body: payload }),
};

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