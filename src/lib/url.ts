export function appendParams(
  params: URLSearchParams,
  values: Record<string, unknown>,
) {
  Object.entries(values).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });
}
