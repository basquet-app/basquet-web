import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useWelcome } from "@/features/welcome/useWelcome";
import { nextFromLocation } from "@/lib/safe-next";

const replace = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ replace, refresh: vi.fn(), push: vi.fn() }) }));
vi.mock("@/services/client/account", () => ({ confirmEligibility: vi.fn(), saveProfile: vi.fn() }));

const visit = (search: string) => window.history.replaceState(null, "", `/welcome${search}`);

describe("return path after welcome", () => {
  afterEach(() => {
    replace.mockClear();
    visit("");
  });

  it("goes back to a same-site ?next=", () => {
    visit("?next=%2Fgift%2FABC%3Fx%3D1");
    const { result } = renderHook(() => useWelcome({ name: "", needsProfile: false }));
    act(() => result.current.enter());
    expect(replace).toHaveBeenCalledWith("/gift/ABC?x=1");
  });

  it("never follows a ?next= that a browser reads as another site", () => {
    for (const next of ["/\\evil.com", "//evil.com", "/.//evil.com", "https://evil.com"]) {
      visit(`?next=${encodeURIComponent(next)}`);
      expect(nextFromLocation()).toBe("/");
      const { result } = renderHook(() => useWelcome({ name: "", needsProfile: false }));
      act(() => result.current.enter());
      expect(replace).toHaveBeenLastCalledWith("/");
    }
  });
});
