import { BROWSER_API_BASE } from "@/constants/env";
import { report } from "@/lib/observability/report";
import { scrubText } from "@/lib/scrub";
import { ApiError, request, type RequestOptions } from "./client";

type TokenGetter = () => Promise<string | null>;
let getToken: TokenGetter = async () => null;

// The auth bridge hands over Privy's getAccessToken once the SDK is ready; every request asks it for a fresh token.
export function setTokenGetter(getter: TokenGetter) {
  getToken = getter;
}

// Guests can browse but not act: a write without a session goes to sign-in instead of the backend, wherever it came from.
export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = await getToken();
  if (!token && options.method && options.method !== "GET") {
    window.location.assign(`/sign-in?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    throw new ApiError(401, "sign_in_required", "Sign in to do that");
  }
  try {
    return await request<T>(path, { ...options, base: BROWSER_API_BASE, token });
  } catch (error) {
    // Screens turn failures into toasts, so this is the one place they get recorded. Gift codes are secrets: scrubbed out.
    report(error, { api: `${options.method ?? "GET"} ${scrubText(path).split("?")[0]}` });
    throw error;
  }
}
