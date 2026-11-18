import Image from "../opengraph-image";

// The gift's share card at a fixed address, for the gift email: the opengraph URL carries a build hash the backend can't know, and ".png" skips the location check (mail proxies fetch from the US).
export async function GET(_request: Request, context: { params: Promise<{ code: string }> }) {
  const image = await Image(context);
  image.headers.set("cache-control", "public, max-age=3600");
  return image;
}
