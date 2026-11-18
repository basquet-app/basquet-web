import { SectionHead } from "@/components/data-display/SectionHead";
import { PersonLink } from "@/components/social/PersonLink";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { Delta } from "@/components/ui/Delta";
import { BuyButton } from "@/features/trading/BuyButton";
import type { Post } from "@/types/social";

export function LiveTitle() {
  return (
    <span className="flex items-center gap-2">
      Live
      <span aria-hidden className="relative flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-60 motion-reduce:animate-none" />
        <span className="relative size-2 rounded-full bg-lime" />
      </span>
    </span>
  );
}

// Trades people are making right now; Copy opens Buy for the same basket.
export function LiveTrades({ trades, size = "sm" }: { trades: Post[]; size?: "sm" | "md" }) {
  if (!trades.length) return null;
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size={size} title={<LiveTitle />} />
      <ul className="-mx-4 flex flex-col">
        {trades.map((t) => (
          <li key={t.id} className="flex items-center gap-3 rounded-md px-4 py-2">
            <PersonLink handle={t.author.handle}>
              <Avatar name={t.author.name} src={t.author.avatar} size="md" />
            </PersonLink>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control text-ink-2">
                <span className="font-semibold text-ink">{t.author.name.split(" ")[0]}</span> {t.action.toLowerCase()}{" "}
                <span className="font-semibold text-ink">{t.subject.name}</span>
              </span>
              <span className="flex items-center gap-1.5 text-small text-ink-3">
                {t.preview ? <Spheres items={t.preview.items.slice(0, 3)} size={20} /> : null}
                {t.preview ? <Delta value={t.preview.returnPct} size="sm" /> : null}· {t.time}
              </span>
            </span>
            <BuyButton basketId={t.subject.id} variant="tertiary" size="sm" icon="copy-trade" aria-label={`Copy ${t.subject.name}`}>
              Copy
            </BuyButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
