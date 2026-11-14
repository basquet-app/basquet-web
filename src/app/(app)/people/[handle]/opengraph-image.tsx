import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { ShareCard } from "@/features/share/og/ShareCard";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { listBasketsBy } from "@/services/catalog";
import { avatarFor } from "@/services/media";
import { getProfile, listBasketsHeldBy } from "@/services/social";

export const alt = "A Basquet profile: the baskets someone makes and holds";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a profile link unfurls as: the stocks in the baskets this person made or holds, on the glass card, and "Follow @them".
export default async function Image({ params }: { params: Promise<{ handle: string }> }) {
  const handle = (await params).handle;
  const [profile, made, held] = await Promise.all([getProfile(handle), listBasketsBy(handle).catch(() => []), listBasketsHeldBy(handle).catch(() => [])]);
  if (!profile) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const tickers = [...new Set([...made, ...held].flatMap((b) => b.allocation.map((a) => a.label)))].slice(0, 6);
  const [logos, avatar, fonts] = await Promise.all([stockLogos(tickers), imageData(profile.person.avatar ?? avatarFor(profile.person.name)), interFonts([600, 700])]);
  const counts = [made.length ? `${made.length} ${made.length === 1 ? "basket" : "baskets"} made` : "", `${profile.followers} ${profile.followers === 1 ? "follower" : "followers"}`].filter(Boolean).join(" · ");
  return new ImageResponse(
    <ShareCard
      lead={`@${profile.person.handle}`}
      accent="on Basquet."
      sub={`${profile.person.name} · ${counts}`}
      title={profile.person.name}
      titleImage={avatar}
      items={tickers.map((label, i) => ({ label, logo: logos[i] }))}
      cta={`Follow @${profile.person.handle}`}
    />,
    { ...size, fonts },
  );
}
