// A failed request, with the backend's code and message so screens can react to it.
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    /** Extra detail some errors carry, e.g. why an account can't be deleted yet. */
    readonly reasons: string[] = [],
    /** Every field the error came with, e.g. basket_exists names the basket that already has this mix. */
    readonly details: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  idempotencyKey?: string;
};

type Transport = RequestOptions & { base: string; token?: string | null; extraHeaders?: Record<string, string> };

export async function request<T>(path: string, { base, token, method = "GET", body, idempotencyKey, extraHeaders }: Transport): Promise<T> {
  const res = await fetch(`${base}${path}`, {
    method,
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      ...extraHeaders,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = (data as { error?: { code?: string; message?: string; reasons?: string[] } & Record<string, unknown> }).error;
    throw new ApiError(res.status, error?.code ?? "error", error?.message ?? `Request failed (${res.status})`, error?.reasons ?? [], error ?? {});
  }
  return data as T;
}

// One key per user action, so a retried tap never places a second order or gift.
export function newIdempotencyKey() {
  return crypto.randomUUID();
}

export const isStatus = (error: unknown, ...statuses: number[]) => error instanceof ApiError && statuses.includes(error.status);

// For endpoints that may not exist yet (v2) or need sign-in: a 401, 403 or 404 becomes the fallback, anything else still throws.
export async function orFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    if (isStatus(error, 401, 403, 404)) return fallback;
    throw error;
  }
}

export const errorMessage = (error: unknown, fallback = "That didn’t work. Try again in a moment.") => (error instanceof Error && error.message ? error.message : fallback);
