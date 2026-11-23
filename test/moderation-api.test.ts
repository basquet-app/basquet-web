import { beforeEach, describe, expect, it, vi } from "vitest";
import { reportPerson, reportPost, setBlocked } from "@/services/client/moderation";
import { listFollowingFeed } from "@/services/client/posts";
import { searchCatalog } from "@/services/client/search";

const api = vi.hoisted(() => vi.fn());
vi.mock("@/api/browser", () => ({ api }));

beforeEach(() => api.mockReset().mockResolvedValue(undefined));

describe("Moderation calls", () => {
  it("reports a post and a profile with an empty reason", async () => {
    await reportPost("p-1");
    await reportPerson("leo watches");
    expect(api).toHaveBeenCalledWith("/posts/p-1/report", { method: "POST", body: {} });
    expect(api).toHaveBeenCalledWith("/users/leo%20watches/report", { method: "POST", body: {} });
  });

  it("blocks with PUT and unblocks with DELETE", async () => {
    await setBlocked("leowatches", true);
    await setBlocked("leowatches", false);
    expect(api).toHaveBeenNthCalledWith(1, "/users/leowatches/block", { method: "PUT" });
    expect(api).toHaveBeenNthCalledWith(2, "/users/leowatches/block", { method: "DELETE" });
  });
});

describe("Following feed", () => {
  it("asks the server for scope=following", async () => {
    api.mockResolvedValue({ posts: [], next: null });
    expect(await listFollowingFeed()).toEqual([]);
    expect(api).toHaveBeenCalledWith("/feed?scope=following");
  });
});

describe("Search people", () => {
  it("keeps each person's photo on their hit", async () => {
    const leo = { name: "Leo Park", handle: "leowatches", avatar: "https://pbs.twimg.com/profile_images/leo.jpg" };
    api.mockResolvedValue({ baskets: [], stocks: [], people: [leo] });
    const [hit] = await searchCatalog("leo");
    expect(hit).toMatchObject({ kind: "person", href: "/people/leowatches", person: leo });
  });
});
