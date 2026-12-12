import Link from "next/link";
import { SectionHead } from "@/components/data-display/SectionHead";
import { PersonLink } from "@/components/social/PersonLink";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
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
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="flex min-w-0 items-baseline gap-1.5 text-small text-ink-2">
                <PersonLink handle={t.author.handle} className="truncate font-medium text-ink focus-ring">{t.author.name.split(" ")[0]}</PersonLink>
                <span className={cn("shrink-0", t.action === "Sold" ? "text-down" : "text-up")}>{t.action.toLowerCase()}</span>
                <span aria-hidden className="shrink-0">·</span>
                <span className="shrink-0 tabular-nums">{t.time}{/^\d+[mhd]$/.test(t.time) ? " ago" : ""}</span>
              </p>
              <div className="flex min-w-0 items-center gap-2">
                {t.preview?.items.length ? <Spheres items={t.preview.items.slice(0, 3)} size={20} /> : null}
                {t.preview?.href ? (
                  <Link href={t.preview.href} className="truncate text-control font-semibold text-ink transition-colors hover:text-accent focus-ring">{t.subject.name}</Link>
                ) : <span className="truncate text-control font-semibold text-ink">{t.subject.name}</span>}
                {t.preview ? <Delta value={t.preview.returnPct} size="sm" className="shrink-0 text-caption font-medium tabular-nums" /> : null}
              </div>
            </div>
            <CopyButton compact subject={t.subject} />
          </li>
        ))}
      </ul>
    </section>
  );
}
