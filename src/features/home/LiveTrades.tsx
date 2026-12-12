import Link from "next/link";
import { SectionHead } from "@/components/data-display/SectionHead";
import { PersonLink } from "@/components/social/PersonLink";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import { LiveDot } from "@/components/ui/LiveDot";
import { CopyButton } from "@/features/trading/CopyButton";
import type { Post } from "@/types/social";

export function LiveTitle() {
  return (
    <span className="flex items-center gap-2.5">
      Live
      <LiveDot />
    </span>
  );
}

// Trades people are making right now; Copy opens Buy for the same basket.
export function LiveTrades({ trades, size = "sm" }: { trades: Post[]; size?: "sm" | "md" }) {
  if (!trades.length) return null;
  const seen = new Set<string>();
  const highlights = trades.filter((trade) => {
    const key = JSON.stringify([trade.author.handle, trade.subject.id, trade.action]);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return (
    <section className="market-rail flex flex-col gap-2">
      <SectionHead size={size} title={<LiveTitle />} action={<TextLink href="/feed">View feed</TextLink>} />
      <ul>
        {highlights.map((t) => (
          <li key={t.id} className="flex items-center gap-3 py-3.5 divider-inset-12">
            <PersonLink handle={t.author.handle} className="flex shrink-0 rounded-full focus-ring">
              <Avatar name={t.author.name} src={t.author.avatar} size="md" />
            </PersonLink>
            <div className="min-w-0 flex-1">
              <p className="text-control text-ink-2 wrap-anywhere">
                <PersonLink handle={t.author.handle} className="font-medium text-ink focus-ring">{t.author.name.split(" ")[0]}</PersonLink>{" "}
                {t.action.toLowerCase()}{" "}
                {t.preview?.href ? (
                  <Link href={t.preview.href} className="font-semibold text-ink transition-colors hover:text-accent focus-ring">{t.subject.name}</Link>
                ) : <span className="font-semibold text-ink">{t.subject.name}</span>}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-caption text-ink-2 tabular-nums">
                <span>{t.time}{/^\d+[mhd]$/.test(t.time) ? " ago" : ""}</span>
                {t.preview ? (
                  <>
                    <span aria-hidden>·</span>
                    <Delta value={t.preview.returnPct} size="sm" className="text-caption font-medium" />
                  </>
                ) : null}
              </div>
            </div>
            <CopyButton compact subject={t.subject} />
          </li>
        ))}
      </ul>
    </section>
  );
}
