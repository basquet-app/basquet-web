import { describe, expect, it } from "vitest";
import { safeNextPath } from "@/lib/safe-next";

const ORIGIN = "https://basquet.trade";

describe("safe next path after sign-in", () => {
  it("keeps same-site paths with their query and hash", () => {
    expect(safeNextPath("/gift/ABC?x=1#claim", ORIGIN)).toBe("/gift/ABC?x=1#claim");
  });

  it("falls back home for anything that could leave the site", () => {
    for (const raw of [null, "", "gift", "//evil.com", "/\\evil.com", "/\\/evil.com", "/.//evil.com", "/..//evil.com", "https://evil.com", "javascript:alert(1)"]) {
      expect(safeNextPath(raw, ORIGIN)).toBe("/");
    }
  });
});
