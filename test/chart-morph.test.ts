import { describe, expect, it } from "vitest";
import { morphEase, morphFrame, sampleAt, zoomFrame } from "@/lib/chart-morph";
import type { Point } from "@/lib/chart";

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

describe("zoomFrame", () => {
  const year: Point[] = [[0, 50], [50, 0], [100, 100]];
  const month: Point[] = [[0, 10], [100, 90]];

  it("starts a zoom in on the old line and ends on the new one, with the rest pushed off the left", () => {
    const first = zoomFrame(year, month, 0.5, 0);
    expect(first.slice(-2)).toEqual([[50, 0], [100, 100]]);
    const last = zoomFrame(year, month, 0.5, 1).filter((p) => p[0] >= 0);
    expect(last).toEqual(month);
  });

  it("starts a zoom out with the old line filling the width, then shrinks it into the new line's right end", () => {
    const first = zoomFrame(month, year, 2, 0);
    expect(first.at(-1)).toEqual([100, 90]);
    expect(first[1][0]).toBeCloseTo(0);
    expect(zoomFrame(month, year, 2, 1)).toEqual(year);
  });

  it("morphs in place when the spans match", () => {
    expect(zoomFrame(year, month, 1, 1)).toEqual(month);
  });
});
