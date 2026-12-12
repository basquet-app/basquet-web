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

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// A range change as a camera move: a shorter range zooms into the right end of the old line, a longer one zooms out
// until the old line is just its right end. ratio is the new span over the old; about equal spans fall back to a morph.
export function zoomFrame(from: Point[], to: Point[], ratio: number, progress: number): Point[] {
  if (!(ratio > 0) || Math.abs(ratio - 1) < 0.05 || from.length < 2 || to.length < 2) return morphFrame(from, to, progress);
  const e = morphEase(progress);
  const left = to[0][0];
  const width = to[to.length - 1][0] - left;
  const lastTo = to.length - 1;
  if (ratio < 1) {
    // Zoom in: the window over the old line narrows from all of it to its last `ratio`, at a steady zoom rate
    // (geometric, so 1Y to 1H doesn't rush at the end); the rest slides off the left.
    const lo = 1 - ratio ** e;
    const x = (g: number) => left + ((g - lo) / (1 - lo)) * width;
    const gone = from.flatMap((p, k) => {
      const g = k / (from.length - 1);
      return g < 1 - ratio ? [[x(g), p[1]] as Point] : [];
    });
    return [...gone, ...to.map((p, i): Point => {
      const g = 1 - ratio * (1 - i / lastTo);
      return [x(g), lerp(sampleAt(from, g)[1], p[1], e)];
    })];
  }
  // Zoom out: the old line starts filling the width as the newest 1/ratio of the new one, then shrinks to it.
  const r = 1 / ratio;
  const lo = 1 - r ** (1 - e);
  return to.map((p, i): Point => {
    const f = i / lastTo;
    const start = f >= 1 - r ? sampleAt(from, (f - (1 - r)) / r)[1] : from[0][1];
    return [left + ((f - lo) / (1 - lo)) * width, lerp(start, p[1], e)];
  });
}
