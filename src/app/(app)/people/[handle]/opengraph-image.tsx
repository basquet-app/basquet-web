import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { ProfileCard } from "@/features/share/og/ProfileCard";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { returnPeriod } from "@/lib/return-period";
import { listBasketsBy } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getProfile } from "@/services/social";

export const alt = "A Basquet profile: the baskets someone makes";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a profile link unfurls as: the person, and their best basket's return.
export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const handle = (await params).handle;
  const [profile, made] = await Promise.all([getProfile(handle), listBasketsBy(handle).catch(() => [])]);
  if (!profile) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const best = [...made].sort((a, b) => b.returnPct - a.returnPct)[0];
  const tickers = best?.allocation.map((a) => a.label) ?? [];
  const [logos, avatar, fonts] = await Promise.all([stockLogos(tickers.slice(0, 3)), imageData(profile.person.avatar ?? avatarFor(profile.person.name)), interFonts([600, 700])]);
  const stats = [made.length ? `${made.length} ${made.length === 1 ? "basket" : "baskets"}` : "", `${profile.followers} ${profile.followers === 1 ? "follower" : "followers"}`].filter(Boolean).join(" · ");
  return new ImageResponse(
    <ProfileCard
      person={{ name: profile.person.name, handle: profile.person.handle, avatar }}
      stats={stats}
      best={best ? { name: best.name, tickers, logos, pct: best.returnPct, period: returnPeriod(best) } : undefined}
    />,
    { ...size, fonts },
  );
}
