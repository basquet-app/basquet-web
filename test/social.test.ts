import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/client";
import { friendsHolding, listAroundMe, listLeaders, listLiveTrades } from "@/services/social";

const serverApi = vi.fn();
const sessionToken = vi.fn();
vi.mock("@/api/server", () => ({ serverApi: (path: string) => serverApi(path), sessionToken: () => sessionToken() }));

const person = (handle: string) => ({ name: handle, handle });
const post = (id: string, handle: string, action: string, type = "basket") => ({ id, author: person(handle), createdAt: new Date().toISOString(), action, subject: { type, id: "b", name: "B" }, preview: { caption: "", returnPct: 0, period: "1Y", items: [] }, body: "", reactions: [] });
const leaders = Array.from({ length: 9 }, (_, i) => ({ ...person(`p${i + 1}`), rank: i + 1, basketName: "B", returnPct: 10 - i }));

beforeEach(() => {
  serverApi.mockReset();
  sessionToken.mockReset().mockResolvedValue("token");
});

describe("social services", () => {
  it("Live shows everyone's basket buys, sells and copies, yours included, never single stocks", async () => {
    serverApi.mockResolvedValue({ posts: [post("1", "me", "Bought"), post("2", "leo", "Sold"), post("3", "leo", "Bought", "stock"), post("4", "ama", "Copied"), post("5", "leo", "Bought")], next: null });
    const trades = await listLiveTrades(4);
    expect(trades.map((t) => t.id)).toEqual(["1", "2", "4", "5"]);
    expect(serverApi).toHaveBeenCalledWith("/feed?scope=everyone");
  });

  it("ranks the top six and finds the people either side of you", async () => {
    serverApi.mockResolvedValue({ leaders, stats: { investors: 9, baskets: 3 } });
    expect((await listLeaders()).map((l) => l.rank)).toEqual([1, 2, 3, 4, 5, 6]);
    expect((await listAroundMe("p8")).map((l) => l.rank)).toEqual([7, 8, 9]);
  });

  it("shows no friends holding a basket for guests, or before the endpoint exists", async () => {
    sessionToken.mockResolvedValue(null);
    expect(await friendsHolding("b")).toEqual([]);
    sessionToken.mockResolvedValue("token");
    serverApi.mockRejectedValue(new ApiError(404, "not_found", "Not found"));
    expect(await friendsHolding("b")).toEqual([]);
  });
});
