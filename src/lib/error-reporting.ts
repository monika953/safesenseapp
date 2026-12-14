/**
 * Reports errors caught by React error boundaries.
 * Hook up your own monitoring service (e.g. Sentry) here if you use one.
 */
export function reportError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  // Loaders and server fns commonly throw a raw Response; pull out status and URL.
  const message =
    error instanceof Response
      ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`
      : error instanceof Error
        ? error.message
        : String(error);
  console.error("[SafeSense] Unhandled UI error:", message, {
    route: window.location.pathname,
    ...context,
  });
}
