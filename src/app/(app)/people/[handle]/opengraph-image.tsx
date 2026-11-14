import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { DsCard } from "@/features/share/og/DsCard";
import { pctHero } from "@/features/share/og/share-copy";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { returnPeriod } from "@/lib/return-period";
import { listBasketsBy } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getProfile } from "@/services/social";

export const alt = "A Basquet profile: the baskets someone makes";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a profile link unfurls as: their name, their best basket's return, its stocks, and their counts.
export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const handle = (await params).handle;
  const [profile, made] = await Promise.all([getProfile(handle), listBasketsBy(handle).catch(() => [])]);
  if (!profile) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const best = [...made].sort((a, b) => b.returnPct - a.returnPct)[0];
  const alloc = best?.allocation ?? [];
  const [logos, avatar, fonts] = await Promise.all([stockLogos(alloc.slice(0, 6).map((a) => a.label)), imageData(profile.person.avatar ?? avatarFor(profile.person.name)), interFonts([600, 700])]);
  const counts = [made.length ? `${made.length} ${made.length === 1 ? "basket" : "baskets"}` : "", `${profile.followers} ${profile.followers === 1 ? "follower" : "followers"}`].filter(Boolean).join(" · ");
  return new ImageResponse(
    <DsCard
      pill={{ label: `@${profile.person.handle}`, image: avatar }}
      title={profile.person.name}
      hero={best ? { ...pctHero(best.returnPct), suffix: `${best.name}, ${returnPeriod(best)}` } : { value: `${made.length}`, color: OG.lime, suffix: "baskets" }}
      stocks={alloc.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      footer={counts}
    />,
    { ...size, fonts },
  );
}
