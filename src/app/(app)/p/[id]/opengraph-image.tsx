import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { DsCard } from "@/features/share/og/DsCard";
import { pctHero, RETURN_FOOTER, showsReturn } from "@/features/share/og/share-copy";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getPostShare } from "@/services/posts";

export const alt = "A trade shared on Basquet";
export const size = OG_SIZE;
export const contentType = "image/png";

// A shared trade: "@nia bought" in the pill, the basket, and how it's done since as a big percent (never dollars).
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const share = await getPostShare((await params).id).catch(() => undefined);
  const basket = share?.post.subject.type === "basket" ? await getBasket(share.post.subject.id).catch(() => undefined) : undefined;
  if (!share || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const { post, trade } = share;
  const sold = post.action === "Sold";
  const verb = sold ? "sold" : post.action === "Copied" ? "copied" : "bought";
  const [logos, avatar, fonts] = await Promise.all([stockLogos(basket.allocation.slice(0, 6).map((a) => a.label)), imageData(post.author.avatar ?? avatarFor(post.author.name)), interFonts([600, 700])]);
  return new ImageResponse(
    <DsCard
      pill={{ label: `@${post.author.handle} ${verb}`, image: avatar }}
      title={basket.name}
      hero={trade && showsReturn(trade.pct) ? { ...pctHero(trade.pct), suffix: sold ? "while they held it" : "since they bought" } : { value: verb === "sold" ? "Sold" : "Bought", color: OG.lime }}
      stocks={basket.allocation.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      footer={trade && showsReturn(trade.pct) ? RETURN_FOOTER : "Tokenized stocks on Base"}
    />,
    { ...size, fonts },
  );
}
