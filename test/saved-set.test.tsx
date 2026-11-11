import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { createSavedSet } from "@/lib/saved-set";

describe("saved set (follows and bookmarks kept in the browser)", () => {
  it("starts from the seed and toggles items in and out", () => {
    const useSet = createSavedSet("test:toggle", ["a"]);
    const { result } = renderHook(() => useSet());
    expect(result.current.items).toEqual(["a"]);

    let now = false;
    act(() => {
      now = result.current.toggle("b");
    });
    expect(now).toBe(true);
    expect(result.current.items).toEqual(["a", "b"]);

    act(() => {
      now = result.current.toggle("a");
    });
    expect(now).toBe(false);
    expect(result.current.items).toEqual(["b"]);
  });

  it("keeps every component using the same set in step", () => {
    const useSet = createSavedSet("test:shared", []);
    const one = renderHook(() => useSet());
    const two = renderHook(() => useSet());
    act(() => {
      one.result.current.toggle("x");
    });
    expect(two.result.current.items).toEqual(["x"]);
  });

  it("survives a reload by reading what was stored", () => {
    createSavedSet("test:persist", []);
    window.localStorage.setItem("test:persist", JSON.stringify(["kept"]));
    const { result } = renderHook(() => createSavedSet("test:persist", [])());
    expect(result.current.items).toEqual(["kept"]);
  });

  it("still toggles for this session when storage is blocked", () => {
    const useSet = createSavedSet("test:blocked", []);
    const { result } = renderHook(() => useSet());
    const spy = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    let now = false;
    act(() => {
      now = result.current.toggle("y");
    });
    expect(now).toBe(true);
    expect(result.current.items).toEqual(["y"]);
    spy.mockRestore();
  });
});
