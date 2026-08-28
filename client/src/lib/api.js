const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const defaultApiUrl = import.meta.env.DEV ? "http://localhost:8000" : "/api";

function normalizeApiUrl(value) {
  const normalized = (value || defaultApiUrl).replace(/\/+$/, "");
  return /\/api$/i.test(normalized) ? normalized : `${normalized}/api`;
}

function resolveApiPath(path) {
  const rawPath = String(path || "");
  const resourcePath = rawPath === "/api"
    ? ""
    : rawPath.replace(/^\/api(?=\/)/i, "");
  return `${API_URL}${resourcePath.startsWith("/") ? resourcePath : `/${resourcePath}`}`;
}

export const API_URL = normalizeApiUrl(configuredApiUrl);

export async function apiRequest(path, options = {}) {
  const {
    signal: callerSignal,
    headers: suppliedHeaders,
    ...requestOptions
  } = options;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => {
    controller.abort(new DOMException("The request timed out", "TimeoutError"));
  }, 12000);
  const abortFromCaller = () => controller.abort(callerSignal.reason);

  if (callerSignal?.aborted) abortFromCaller();
  else callerSignal?.addEventListener("abort", abortFromCaller, { once: true });

  try {
    const response = await fetch(resolveApiPath(path), {
      ...requestOptions,
      signal: controller.signal,
      headers: {
        ...(requestOptions.body ? { "Content-Type": "application/json" } : {}),
        ...suppliedHeaders,
      },
    });

    const payload = response.status === 204
      ? {}
      : await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.message || "Something went wrong. Please try again.");
    }

    return payload;
  } finally {
    window.clearTimeout(timeout);
    callerSignal?.removeEventListener("abort", abortFromCaller);
  }
}
