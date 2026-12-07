import { afterEach, describe, expect, it, vi } from "vitest";
import { SIGN_IN_EVENT } from "@/constants/sign-in";
import { api, setTokenGetter } from "@/api/browser";
import { ApiError, orFallback, request } from "@/api/client";

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

const reply = (status: number, body?: unknown) => new Response(body === undefined ? null : JSON.stringify(body), { status });

afterEach(() => {
  fetchMock.mockReset();
  setTokenGetter(async () => null);
});

describe("API client", () => {
  it("sends JSON with the bearer token and idempotency key", async () => {
    fetchMock.mockResolvedValue(reply(202, { order: { id: "o1" } }));
    const data = await request("/orders", { base: "http://api", token: "tok", method: "POST", body: { kind: "buy" }, idempotencyKey: "key-12345" });
    expect(data).toEqual({ order: { id: "o1" } });
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("http://api/orders");
    expect(init.headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer tok", "Idempotency-Key": "key-12345" });
    expect(init.body).toBe('{"kind":"buy"}');
  });

  it("leaves auth off when signed out and resolves 204 to nothing", async () => {
    fetchMock.mockResolvedValue(reply(204));
    await expect(request("/x", { base: "", method: "DELETE" })).resolves.toBeUndefined();
    expect(fetchMock.mock.calls[0]![1].headers).toEqual({});
  });

  it("turns the backend's error shape into an ApiError", async () => {
    fetchMock.mockResolvedValue(reply(403, { error: { code: "not_eligible", message: "Not available" } }));
    const error = await request("/orders", { base: "" }).catch((e) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({ status: 403, code: "not_eligible", message: "Not available" });
  });

  it("goes through the same-origin proxy with a fresh token in the browser", async () => {
    setTokenGetter(async () => "fresh");
    fetchMock.mockResolvedValue(reply(200, { ok: true }));
    await api("/me");
    expect(fetchMock.mock.calls[0]![0]).toBe("/api/me");
    expect(fetchMock.mock.calls[0]![1].headers.Authorization).toBe("Bearer fresh");
  });

  it("falls back quietly when an endpoint isn't there yet, but not on server errors", async () => {
    await expect(orFallback(Promise.reject(new ApiError(404, "not_found", "")), [])).resolves.toEqual([]);
    await expect(orFallback(Promise.reject(new ApiError(500, "error", "boom")), [])).rejects.toThrow("boom");
  });
});

describe("account deletion", () => {
  it("maps 204, 409 with reasons, and 404", async () => {
    const { deleteAccount } = await import("@/services/client/delete-account");
    setTokenGetter(async () => "session");
    fetchMock.mockResolvedValueOnce(reply(204));
    await expect(deleteAccount()).resolves.toEqual({ kind: "deleted" });
    expect(fetchMock.mock.calls[0]![1]).toMatchObject({ method: "DELETE", body: '{"confirm":true}' });
    fetchMock.mockResolvedValueOnce(reply(409, { error: { code: "account_not_empty", message: "", reasons: ["cash"] } }));
    await expect(deleteAccount()).resolves.toEqual({ kind: "not_empty", reasons: ["cash"] });
    fetchMock.mockResolvedValueOnce(reply(404, { error: { code: "not_found", message: "" } }));
    await expect(deleteAccount()).resolves.toEqual({ kind: "unavailable" });
  });
});

describe("guests", () => {
  it("never send a write: it opens the sign-in dialog instead of reaching the backend", async () => {
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", { dispatchEvent });
    setTokenGetter(async () => null);
    await expect(api("/orders", { method: "POST", body: {} })).rejects.toMatchObject({ code: "sign_in_required" });
    expect(fetchMock).not.toHaveBeenCalled();
    expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: SIGN_IN_EVENT }));
    vi.unstubAllGlobals();
  });
});
