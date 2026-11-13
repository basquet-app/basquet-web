import { cookies, headers } from "next/headers";
import { connection } from "next/server";
import { PRIVY_TOKEN_COOKIE, SERVER_API_URL } from "@/constants/env";
import { geoForwardHeaders } from "@/lib/geo";
import { request } from "./client";

// The signed-in person's Privy access token, if the browser sent one.
export async function sessionToken() {
  return (await cookies()).get(PRIVY_TOKEN_COOKIE)?.value ?? null;
}

// A backend read for a Server Component, forwarding the session as a Bearer token and the visitor's country, so the backend checks both.
// Always request-time (connection), so times like "5m ago" are worked out per request, never baked into a prerender.
export async function serverApi<T>(path: string): Promise<T> {
  await connection();
  return request<T>(path, { base: SERVER_API_URL, token: await sessionToken(), extraHeaders: geoForwardHeaders(await headers()) });
}
