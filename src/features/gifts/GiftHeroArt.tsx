import { ReplayOnHover } from "@/components/motion/ReplayOnHover";
import { GiftIllustration } from "./GiftIllustration";

type GiftHeroArtProps = {
  tickers?: string[];
  tag?: string;
};

// Banner art whose opening replays on hover.
export function GiftHeroArt({ tickers, tag }: GiftHeroArtProps) {
  return (
    <ReplayOnHover>
      <GiftIllustration tickers={tickers} tag={tag} />
    </ReplayOnHover>
  );
}
