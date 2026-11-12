import { afterEach, describe, expect, it, vi } from "vitest";

const load = async (env: Record<string, string>) => {
  vi.resetModules();
  for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
  return import("@/lib/geo");
};
const from = (country?: string) => new Headers(country ? { "cf-ipcountry": country } : {});

afterEach(() => vi.unstubAllEnvs());

describe("location", () => {
  it("blocks the US and sanctioned countries, and allows the rest", async () => {
    const { locate } = await load({ GEO_REQUIRED: "true" });
    expect(locate(from("DE"))).toEqual({ country: "DE", allowed: true, reason: null });
    expect(locate(from("us"))).toEqual({ country: "US", allowed: false, reason: "blocked" });
    expect(locate(from("KP")).reason).toBe("blocked");
  });

  it("treats a missing, unknown or Tor location as unverifiable when the check is required", async () => {
    const { locate } = await load({ GEO_REQUIRED: "true" });
    for (const h of [from(), from("XX"), from("T1")]) expect(locate(h)).toMatchObject({ allowed: false, reason: "unknown" });
    const relaxed = await load({ GEO_REQUIRED: "false" });
    expect(relaxed.locate(from()).allowed).toBe(true);
  });

  it("uses the configured list, and forwards the country with our secret to the backend", async () => {
    const { locate, geoForwardHeaders } = await load({ BLOCKED_COUNTRIES: "GB,CA", GEO_PROXY_SECRET: "s3" });
    expect(locate(from("GB")).allowed).toBe(false);
    expect(locate(from("US")).allowed).toBe(true);
    expect(geoForwardHeaders(from("FR"))).toEqual({ "cf-ipcountry": "FR", "x-basquet-geo-secret": "s3" });
  });
});
