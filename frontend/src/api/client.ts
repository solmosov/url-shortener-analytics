import { tokenStorage } from "./tokenStorage";

export const baseUrl = import.meta.env.VITE_API_URL ?? "";

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function getTimezone() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}

type RequestOptions = Omit<RequestInit, "body" | "headers"> & {
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
};

async function send(
  path: string,
  token: string | null,
  { body, headers, ...init }: Omit<RequestOptions, "auth">,
) {
  const response = await fetch(`${baseUrl}/api/v1${path}`, {
    ...init,
    credentials: "include",
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
      "X-Timezone": getTimezone(),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => null);

  return { response, data };
}

function toApiError(status: number, data: { message?: string } | null) {
  return new ApiError(
    data?.message || "Something went wrong. Please try again.",
    status,
    data,
  );
}

let refreshPromise: Promise<string> | null = null;

async function requestNewToken() {
  const { response, data } = await send("/auth/refresh", null, {
    method: "POST",
  });

  if (!response.ok) {
    throw toApiError(response.status, data);
  }

  tokenStorage.set(data.access_token);

  return data.access_token as string;
}

function refreshAccessToken() {
  refreshPromise ??= (
    navigator.locks
      ? navigator.locks.request("auth-refresh", requestNewToken)
      : requestNewToken()
  ).finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

export async function restoreSession() {
  await refreshAccessToken().catch(() => null);
}

export async function apiRequest<T>(
  path: string,
  { auth = true, ...options }: RequestOptions = {},
): Promise<T> {
  const token = auth ? tokenStorage.get() : null;

  let result = await send(path, token, options);

  if (result.response.status === 401 && token) {
    const currentToken = tokenStorage.get();

    if (!currentToken) {
      throw toApiError(401, result.data);
    }

    const newToken =
      currentToken !== token ? currentToken : await refreshAccessToken();
    result = await send(path, newToken, options);
  }

  if (!result.response.ok) {
    throw toApiError(result.response.status, result.data);
  }

  return result.data as T;
}