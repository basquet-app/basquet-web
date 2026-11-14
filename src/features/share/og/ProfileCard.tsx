import { OG } from "@/constants/og-theme";
import { Ball } from "./Ball";
import { CardFrame, Logos, toneColor } from "./CardFrame";
import { OgLogo } from "./OgLogo";
import { pctHero } from "./share-copy";

type ProfileCardProps = {
  person: { name: string; handle: string; avatar?: string };
  stats: string;
  best?: { name: string; tickers: string[]; logos: (string | undefined)[]; pct: number; period: string };
};

// A profile's card: the person on the left, their best basket and its return on the right.
export function ProfileCard({ person, stats, best }: ProfileCardProps) {
  return (
    <CardFrame>
      <OgLogo size={30} />
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <Ball label={person.name} logo={person.avatar} size={150} i={0} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 68, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1 }}>{person.name}</span>
            <span style={{ fontSize: 30, fontWeight: 600, color: OG.ink2 }}>{`@${person.handle} · ${stats}`}</span>
          </div>
        </div>
        {best ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
            <span style={{ fontSize: 24, fontWeight: 600, color: OG.ink2 }}>Best basket</span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Logos tickers={best.tickers} logos={best.logos} size={40} />
              <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.8 }}>{best.name}</span>
            </div>
            <span style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1, color: toneColor(best.pct) }}>{pctHero(best.pct).value}</span>
            <span style={{ fontSize: 24, fontWeight: 600, color: OG.ink2 }}>{best.period}</span>
          </div>
        ) : null}
      </div>
    </CardFrame>
  );
}
