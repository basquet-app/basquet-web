import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import { PRIVY_SESSION_COOKIE, PRIVY_TOKEN_COOKIE, SERVER_API_URL } from "@/constants/env";
import { geoForwardHeaders } from "@/lib/geo";
import { request } from "./client";

// The signed-in person's Privy access token, if the browser sent one.
export async function sessionToken() {
  return (await cookies()).get(PRIVY_TOKEN_COOKIE)?.value ?? null;
}

// Whether the browser still holds a Privy session it can renew, so a page rendered without you is about to become yours.
export async function hasRenewableSession() {
  return (await cookies()).has(PRIVY_SESSION_COOKIE);
}

// A backend read for a Server Component, forwarding the session as a Bearer token and the visitor's country, so the backend checks both.
// Always request-time (connection), so times like "5m ago" are worked out per request, never baked into a prerender.
export async function serverApi<T>(path: string): Promise<T> {
  await connection();
  return request<T>(path, { base: SERVER_API_URL, token: await sessionToken(), extraHeaders: geoForwardHeaders(await headers()) });
}
