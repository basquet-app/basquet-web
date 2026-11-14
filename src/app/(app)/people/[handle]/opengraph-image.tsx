import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { HeroCard } from "@/features/share/og/HeroCard";
import { pctHero, returnCaption } from "@/features/share/og/share-copy";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { getBasketLine, listBasketsBy } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getProfile } from "@/services/social";

export const alt = "A Basquet profile: the baskets someone makes";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a profile link unfurls as: their best basket's return as the big number over its chart, and "Follow @them".
export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const handle = (await params).handle;
  const [profile, made] = await Promise.all([getProfile(handle), listBasketsBy(handle).catch(() => [])]);
  if (!profile) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const best = [...made].sort((a, b) => b.returnPct - a.returnPct)[0];
  const tickers = best?.allocation.map((a) => a.label) ?? [];
  const [logos, avatar, series, fonts] = await Promise.all([
    stockLogos(tickers.slice(0, 4)),
    imageData(profile.person.avatar ?? avatarFor(profile.person.name)),
    best ? getBasketLine(best.id, best.period === "ALL" ? "1Y" : best.period, best.since ?? undefined) : Promise.resolve([]),
    interFonts([600, 700]),
  ]);
  const followers = `${profile.followers} ${profile.followers === 1 ? "follower" : "followers"}`;
  return new ImageResponse(
    <HeroCard
      who={{ name: profile.person.name, avatar, line: `@${profile.person.handle} · ${followers}` }}
      basket={best ? { name: `Best basket: ${best.name}`, tickers, logos } : { name: profile.person.name, tickers: [], logos: [] }}
      hero={best ? { ...pctHero(best.returnPct), label: returnCaption(best) } : { value: `${made.length}`, tone: "lime", label: "baskets made on Basquet" }}
      series={series}
      cta={`Follow @${profile.person.handle}`}
    />,
    { ...size, fonts },
  );
}
