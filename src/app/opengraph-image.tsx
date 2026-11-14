import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { DsCard } from "@/features/share/og/DsCard";
import { interFonts, stockLogos } from "@/lib/og-assets";

export const alt = "Basquet: baskets of tokenized stocks on Base";
export const size = OG_SIZE;
export const contentType = "image/png";

// Well-known tickers, so the card reads at a glance as "stocks".
const TICKERS = ["NVDA", "AAPL", "TSLA", "MSFT", "AMZN", "META"];

// The card any Basquet link unfurls as when its page has no card of its own (home, portfolio, settings), and the landing page's.
export default async function Image() {
  const [logos, fonts] = await Promise.all([stockLogos(TICKERS), interFonts([600, 700])]);
  return new ImageResponse(
    <DsCard title="Many stocks. One tap." hero={{ value: "From $5", color: OG.lime }} stocks={TICKERS.map((label, i) => ({ label, logo: logos[i] }))} footer="Tokenized stocks on Base" />,
    { ...size, fonts },
  );
}
