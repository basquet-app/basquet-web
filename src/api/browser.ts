import { BROWSER_API_BASE } from "@/constants/env";
import { request, type RequestOptions } from "./client";

type TokenGetter = () => Promise<string | null>;
let getToken: TokenGetter = async () => null;

// The auth bridge hands over Privy's getAccessToken once the SDK is ready; every request asks it for a fresh token.
export function setTokenGetter(getter: TokenGetter) {
  getToken = getter;
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  return request<T>(path, { ...options, base: BROWSER_API_BASE, token: await getToken() });
}
