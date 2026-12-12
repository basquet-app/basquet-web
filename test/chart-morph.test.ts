import { describe, expect, it } from "vitest";
import { morphEase, morphFrame, sampleAt } from "@/lib/chart-morph";

describe("chart morph", () => {
  it("eases in and out on a cosine, clamped to the ends", () => {
    expect(morphEase(0)).toBe(0);
    expect(morphEase(0.5)).toBeCloseTo(0.5);
    expect(morphEase(1)).toBe(1);
    expect(morphEase(2)).toBe(1);
  });

  it("samples a line between its points", () => {
    expect(sampleAt([[0, 0], [10, 20]], 0.25)).toEqual([2.5, 5]);
    expect(sampleAt([[0, 0], [10, 20], [20, 0]], 1)).toEqual([20, 0]);
  });

  it("starts on the old line and ends on the new one, even with a different point count", () => {
    const from: [number, number][] = [[0, 10], [100, 10]];
    const to: [number, number][] = [[0, 0], [50, 50], [100, 0]];
    expect(morphFrame(from, to, 0)).toEqual([[0, 10], [50, 10], [100, 10]]);
    expect(morphFrame(from, to, 1)).toEqual(to);
  });
});
