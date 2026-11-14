import { logoFor } from "@/services/media";

// Coinbase serves stock logos as binary/octet-stream, so the type comes from the file's first bytes.
const sniff = (b: Buffer) => (b[0] === 0x89 && b[1] === 0x50 ? "image/png" : b[0] === 0xff && b[1] === 0xd8 ? "image/jpeg" : b.subarray(0, 256).toString().includes("<svg") ? "image/svg+xml" : undefined);

// A remote image as a data URL, or undefined: next/og fails the whole card on one broken image, so misses fall back instead.
export async function imageData(url: string | undefined): Promise<string | undefined> {
  if (!url) return undefined;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000), next: { revalidate: 86_400 } });
    if (!res.ok) return undefined;
    const bytes = Buffer.from(await res.arrayBuffer());
    const type = sniff(bytes) ?? res.headers.get("content-type") ?? "";
    // next/og draws PNG, JPEG and SVG; anything else (WebP) falls back to the lettered disc.
    if (!/^image\/(png|jpeg|svg\+xml)$/.test(type)) return undefined;
    return `data:${type};base64,${bytes.toString("base64")}`;
  } catch {
    return undefined;
  }
}

export const stockLogos = (tickers: string[]) => Promise.all(tickers.map((t) => imageData(logoFor(t))));

// Inter at the weights the cards use, from Google Fonts (next/og can't use next/font). No font means next/og's default face.
export async function interFonts(weights: number[]) {
  const fonts = await Promise.all(
    weights.map(async (weight) => {
      try {
        const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}`, { signal: AbortSignal.timeout(3000), next: { revalidate: 86_400 } })).text();
        const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
        if (!src) return null;
        const data = await (await fetch(src, { signal: AbortSignal.timeout(3000), next: { revalidate: 86_400 } })).arrayBuffer();
        return { name: "Inter", data, weight: weight as 400 | 600 | 700, style: "normal" as const };
      } catch {
        return null;
      }
    }),
  );
  return fonts.filter((f) => f !== null);
}
