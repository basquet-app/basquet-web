import type { Point } from "./chart";

// Liveline's window transition: 750ms on a cosine ease.
export const MORPH_MS = 750;

export const morphEase = (t: number) => (1 - Math.cos(Math.min(Math.max(t, 0), 1) * Math.PI)) / 2;

// The line at a fraction of the way along its points, so lines with different point counts can morph into each other.
export function sampleAt(points: Point[], fraction: number): Point {
  const at = fraction * (points.length - 1);
  const i = Math.floor(at);
  const j = Math.min(i + 1, points.length - 1);
  const t = at - i;
  return [points[i][0] + (points[j][0] - points[i][0]) * t, points[i][1] + (points[j][1] - points[i][1]) * t];
}

// The old line resampled onto the new one's points, then each point eased toward its target.
export function morphFrame(from: Point[], to: Point[], progress: number): Point[] {
  const e = morphEase(progress);
  return to.map((p, i) => {
    const start = sampleAt(from, to.length > 1 ? i / (to.length - 1) : 0);
    return [start[0] + (p[0] - start[0]) * e, start[1] + (p[1] - start[1]) * e];
  });
}
