import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { FlowCard } from "@/features/share/og/FlowCard";
import { pctLine } from "@/features/share/og/share-copy";
import { interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { getPostShare } from "@/services/posts";

export const alt = "A trade shared on Basquet";
export const size = OG_SIZE;
export const contentType = "image/png";

// "@nia bought Chip Kings." with how it's done since (percent only, never dollars), the stocks flowing into the basket.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const share = await getPostShare((await params).id).catch(() => undefined);
  const basket = share?.post.subject.type === "basket" ? await getBasket(share.post.subject.id).catch(() => undefined) : undefined;
  if (!share || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const { post, trade } = share;
  const sold = post.action === "Sold";
  const tickers = basket.allocation.slice(0, 6).map((a) => a.label);
  const [logos, fonts] = await Promise.all([stockLogos(tickers), interFonts([600, 700])]);
  const verb = sold ? "sold" : post.action === "Copied" ? "copied" : "bought";
  return new ImageResponse(
    <FlowCard
      lead={`@${post.author.handle} ${verb}`}
      accent={`${basket.name}.`}
      sub={trade ? pctLine(trade.pct, sold ? "while they held it" : "since they bought") : "Tokenized stocks on Base · no network fees"}
      items={tickers.map((label, i) => ({ label, logo: logos[i] }))}
      cta={{ label: sold ? `See ${basket.name}` : `Buy ${basket.name}`, logos }}
    />,
    { ...size, fonts },
  );
}
