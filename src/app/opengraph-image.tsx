import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/constants/og-theme";
import { ShareCard } from "@/features/share/og/ShareCard";
import { interFonts, stockLogos } from "@/lib/og-assets";

export const alt = "Basquet: baskets of tokenized stocks on Base";
export const size = OG_SIZE;
export const contentType = "image/png";

// Well-known tickers, so the card reads at a glance as "stocks".
const TICKERS = ["NVDA", "AAPL", "TSLA", "MSFT", "AMZN", "META"];
const WEIGHTS = [25, 20, 15, 15, 15, 10];

// The card any Basquet link unfurls as when its page has no card of its own (home, portfolio, settings), and the landing page's.
export default async function Image() {
  const [logos, fonts] = await Promise.all([stockLogos(TICKERS), interFonts([600, 700])]);
  return new ImageResponse(
    <ShareCard
      lead="Many stocks."
      accent="One tap."
      sub="Tokenized stocks on Base, from $5"
      title="Your basket"
      items={TICKERS.map((label, i) => ({ label, weight: WEIGHTS[i], logo: logos[i] }))}
      cta="Buy a basket"
    />,
    { ...size, fonts },
  );
}
