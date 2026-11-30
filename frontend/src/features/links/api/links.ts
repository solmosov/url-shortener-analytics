import { apiRequest, baseUrl } from "@/api/client";
import useAuth from "@/features/auth/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type Link = {
  id: string;
  original_url: string;
  short_code: string;
  expires_at?: string;
  is_active: boolean;
  total_clicks: number;
};

export type CreateLinkPayload = {
  original_url: string;
  expires_at?: string;
};

export const linkKeys = {
  all: ["links"] as const,
  detail: (id: string) => ["links", id] as const,
};

export const linksApi = {
  getAll: (token: string | null) => apiRequest<Link[]>("/links", { token }),
  getById: (id: string, token: string | null) => apiRequest<Link>(`/links/${id}`, { token }),
  create: (payload: CreateLinkPayload, token: string | null) =>
    apiRequest<Link>("/links", { method: "POST", body: payload, token }),
  remove: (id: string, token: string | null) =>
    apiRequest<void>(`/links/${id}`, { method: "DELETE", token }),
};

export function buildShortUrl(shortCode: string) {
  const origin = baseUrl || window.location.origin;
  return `${origin}/${shortCode}`;
}

export function useLinksQuery() {
  const { token } = useAuth();

  return useQuery({
    queryKey: linkKeys.all,
    queryFn: () => linksApi.getAll(token),
    enabled: !!token,
  });
}

export function useLinkQuery(id: string) {
  const { token } = useAuth();

  return useQuery({
    queryKey: linkKeys.detail(id),
    queryFn: () => linksApi.getById(id, token),
    enabled: !!token && !!id,
  });
}

export function useCreateLinkMutation() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateLinkPayload) => linksApi.create(payload, token),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: linkKeys.all }),
  });
}

export function useDeleteLinkMutation() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => linksApi.remove(id, token),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: linkKeys.all }),
  });
}