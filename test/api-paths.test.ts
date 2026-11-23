import { beforeEach, describe, expect, it, vi } from "vitest";
import { setRecurringPaused } from "@/services/client/orders";
import { heldPosition, updateWeights } from "@/services/client/rebalance";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));

describe("path parameters in API calls", () => {
  beforeEach(() => api.mockReset().mockResolvedValue({ position: null }));

  it("are URL-encoded, so an id can't reach another route", async () => {
    await heldPosition("../admin?x=1");
    await updateWeights("a/b", []);
    await setRecurringPaused("r#1", true);
    expect(api.mock.calls.map((call) => call[0])).toEqual(["/baskets/..%2Fadmin%3Fx%3D1/position", "/baskets/a%2Fb/weights", "/recurring/r%231"]);
  });
});
