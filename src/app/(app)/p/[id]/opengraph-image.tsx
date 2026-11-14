import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { HeroCard } from "@/features/share/og/HeroCard";
import { pctHero } from "@/features/share/og/share-copy";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket, getBasketLine } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getPostShare } from "@/services/posts";

export const alt = "A trade shared on Basquet";
export const size = OG_SIZE;
export const contentType = "image/png";

// A P&L card for a shared trade: how the basket has done since the buy, as a big percent (never dollars), over its chart.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const share = await getPostShare((await params).id).catch(() => undefined);
  const basket = share?.post.subject.type === "basket" ? await getBasket(share.post.subject.id).catch(() => undefined) : undefined;
  if (!share || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const { post, trade } = share;
  const sold = post.action === "Sold";
  const tickers = basket.allocation.map((a) => a.label);
  const verb = sold ? "sold" : post.action === "Copied" ? "copied" : "bought";
  const [logos, avatar, series, fonts] = await Promise.all([
    stockLogos(tickers.slice(0, 4)),
    imageData(post.author.avatar ?? avatarFor(post.author.name)),
    getBasketLine(basket.id, "1Y", trade?.from),
    interFonts([600, 700]),
  ]);
  const hero = trade ? { ...pctHero(trade.pct), label: sold ? "while they held it" : "since they bought" } : { value: verb === "sold" ? "Sold" : "New buy", tone: "lime" as const, label: "Baskets of tokenized stocks on Base" };
  return new ImageResponse(
    <HeroCard
      who={{ name: post.author.name, avatar, line: `@${post.author.handle} ${verb}` }}
      basket={{ name: basket.name, tickers, logos }}
      hero={hero}
      series={series}
      cta={sold ? `See ${basket.name}` : `Buy ${basket.name}`}
    />,
    { ...size, fonts },
  );
}
