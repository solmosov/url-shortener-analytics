import { apiRequest, baseUrl } from "@/api/client";
import useAuth from "@/features/auth/hooks/useAuth";
import { buildQueryString } from "@/lib/query";
import type { Page, PageParams } from "@/types/pagination";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export type Link = {
  id: string;
  original_url: string;
  title: string | null;
  short_code: string;
  expires_at?: string;
  is_active: boolean;
  total_clicks: number;
  created_at: string;
  updated_at: string;
};

export type CreateLinkPayload = {
  original_url: string;
  title?: string;
  expires_at?: string;
};

export const linkKeys = {
  all: ["links"] as const,
  list: (params: PageParams) => ["links", "list", params] as const,
  detail: (id: string) => ["links", "detail", id] as const,
};

export const linksApi = {
  getAll: (params?: PageParams) =>
    apiRequest<Page<Link>>(`/links${buildQueryString(params)}`),
  getById: (id: string) => apiRequest<Link>(`/links/${id}`),
  create: (payload: CreateLinkPayload) =>
    apiRequest<Link>("/links", { method: "POST", body: payload }),
  remove: (id: string) =>
    apiRequest<void>(`/links/${id}`, { method: "DELETE" }),
};

export function buildShortUrl(shortCode: string) {
  const origin = baseUrl || window.location.origin;
  return `${origin}/${shortCode}`;
}

export function useLinksQuery(params: PageParams = {}) {
  const { token } = useAuth();

  return useQuery({
    queryKey: linkKeys.list(params),
    queryFn: () => linksApi.getAll(params),
    enabled: !!token,
    placeholderData: keepPreviousData,
  });
}

export function useLinkQuery(id: string) {
  const { token } = useAuth();

  return useQuery({
    queryKey: linkKeys.detail(id),
    queryFn: () => linksApi.getById(id),
    enabled: !!token && !!id,
  });
}

export function useCreateLinkMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateLinkPayload) => linksApi.create(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: linkKeys.all }),
  });
}

export function useDeleteLinkMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => linksApi.remove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: linkKeys.all }),
  });
}