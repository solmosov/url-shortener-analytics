export function buildQueryString(
  params?: Record<string, string | number | boolean | undefined | null>,
) {
  if (!params) return "";

  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    search.append(key, String(value));
  });

  const result = search.toString();
  return result ? `?${result}` : "";
}