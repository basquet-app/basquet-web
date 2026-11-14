import { Suspense } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { FeaturedBasket } from "./FeaturedBasket";

const BENEFITS: { icon: IconName; title: string; detail: string }[] = [
  { icon: "gift", title: "Gift a basket", detail: "Send $5 or more of any basket to a friend." },
  { icon: "repeat", title: "Buy on repeat", detail: "Weekly or monthly. Set it once." },
  { icon: "zap", title: "No network fees", detail: "We pay them on buys, sells and gifts." },
];

// The left column on desktop (below the card on phones): what Basquet is, three reasons, and a live basket.
export function SignInPitch() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <h2 className="text-page text-balance lg:text-page-lg">Baskets of tokenized stocks on Base</h2>
        <p className="max-w-120 text-lead text-ink-2">Buy a small piece of the companies you believe in, from $5. Copy friends, send gifts and share your picks.</p>
      </div>
      <ul className="flex flex-col gap-4">
        {BENEFITS.map((b) => (
          <li key={b.title} className="flex items-center gap-3.5">
            <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[b.icon])}>
              <Glyph icon={b.icon} />
            </span>
            <span>
              <span className="block text-control font-semibold">{b.title}</span>
              <span className="block text-small text-ink-2">{b.detail}</span>
            </span>
          </li>
        ))}
      </ul>
      <Suspense fallback={<Skeleton className="h-64 w-full max-w-100 rounded-lg" />}>
        <FeaturedBasket />
      </Suspense>
    </div>
  );
}
