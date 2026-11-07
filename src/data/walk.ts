// Deterministic price walk so demo charts render identically on server and client
export function priceWalk(length: number, seed: number, drift: number, start = 100) {
  let value = start;
  let s = seed;
  const out: number[] = [];
  for (let i = 0; i < length; i++) {
    s = (s * 9301 + 49297) % 233280;
    value *= 1 + drift + (s / 233280 - 0.5) * 0.045;
    out.push(Number(value.toFixed(2)));
  }
  return out;
}

// Bends a walk so it ends exactly at the target while keeping its shape
export function fitToEnd(values: number[], target: number) {
  const n = values.length;
  if (n < 2) return values;
  const factor = target / values[n - 1];
  return values.map((v, i) => Number((v * factor ** (i / (n - 1))).toFixed(2)));
}
