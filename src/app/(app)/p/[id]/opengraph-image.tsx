import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { TradeCard } from "@/features/share/og/TradeCard";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getPostShare } from "@/services/posts";

export const alt = "A trade shared on Basquet";
export const size = OG_SIZE;
export const contentType = "image/png";

// A P&L card for a shared trade: how the basket has done since the buy, as a big percent (never dollars).
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const share = await getPostShare((await params).id).catch(() => undefined);
  const basket = share?.post.subject.type === "basket" ? await getBasket(share.post.subject.id).catch(() => undefined) : undefined;
  if (!share || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const { post, trade } = share;
  const sold = post.action === "Sold";
  const tickers = basket.allocation.map((a) => a.label);
  const verb = sold ? "sold" : post.action === "Copied" ? "copied" : "bought";
  const [logos, avatar, fonts] = await Promise.all([stockLogos(tickers.slice(0, 3)), imageData(post.author.avatar ?? avatarFor(post.author.name)), interFonts([600, 700])]);
  return new ImageResponse(
    <TradeCard
      who={{ name: post.author.name, handle: post.author.handle, avatar, verb }}
      basket={{ name: basket.name, tickers, logos }}
      pct={trade?.pct ?? null}
      caption={trade ? (sold ? "while they held it" : "since they bought") : "Baskets of tokenized stocks on Base"}
    />,
    { ...size, fonts },
  );
}
