import Image from "../opengraph-image";

// The basket's share card at a fixed address, for the builder's success screen: the opengraph URL carries a build hash.
export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  return Image(context);
}
