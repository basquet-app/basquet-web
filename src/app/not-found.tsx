import { ButtonLink } from "@/components/ui/ButtonLink";
import { Kicker } from "@/components/ui/Kicker";
import { SystemPage } from "@/components/layout/SystemPage";
import { Suspense } from "react";
import { NotFoundCode } from "@/features/system/NotFoundCode";
import { PopularBaskets } from "@/features/system/PopularBaskets";

export default function NotFound() {
  return (
    <SystemPage>
      <NotFoundCode />
      <h1 className="mt-8 text-display sm:text-display-xl">This basket is empty</h1>
      <p className="mt-4 max-w-130 text-lead text-ink-2">The page you’re after was moved, sold, or never existed. Here’s where the good stuff is.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2.5">
        <ButtonLink href="/" size="lg" icon="home">Back to home</ButtonLink>
        <ButtonLink href="/baskets" size="lg" variant="tertiary" icon="search">Explore baskets</ButtonLink>
      </div>
      <div className="mt-14 mb-4">
        <Kicker>Popular this week</Kicker>
      </div>
      <Suspense>
        <PopularBaskets />
      </Suspense>
    </SystemPage>
  );
}
