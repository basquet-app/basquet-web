import { cookies } from "next/headers";
import { API_URL, PRIVY_TOKEN_COOKIE } from "@/constants/env";
import { request } from "./client";

// The signed-in person's Privy access token, if the browser sent one.
export async function sessionToken() {
  return (await cookies()).get(PRIVY_TOKEN_COOKIE)?.value ?? null;
}

// A backend read for a Server Component, forwarding the session as a Bearer token so the backend verifies it.
export async function serverApi<T>(path: string): Promise<T> {
  return request<T>(path, { base: API_URL, token: await sessionToken() });
}
