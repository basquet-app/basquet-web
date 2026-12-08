import { readStockTokens } from "@/lib/stock-tokens";

export async function GET() {
  return Response.json(await readStockTokens(), { headers: { "cache-control": "public, max-age=900, s-maxage=900" } });
}
