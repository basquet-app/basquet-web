import { BROWSER_API_BASE } from "@/constants/env";
import { SIGN_IN_EVENT } from "@/constants/sign-in";
import { report } from "@/lib/observability/report";
import { scrubText } from "@/lib/scrub";
import { ApiError, request, type RequestOptions } from "./client";

type TokenGetter = () => Promise<string | null>;
let getToken: TokenGetter = async () => null;

// The auth bridge hands over Privy's getAccessToken once the SDK is ready; every request asks it for a fresh token.
export function setTokenGetter(getter: TokenGetter) {
  getToken = getter;
}

// Guests can browse but not act: a write without a session opens the sign-in dialog instead of reaching the backend.
export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = await getToken();
  if (!token && options.method && options.method !== "GET") {
    window.dispatchEvent(new Event(SIGN_IN_EVENT));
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
