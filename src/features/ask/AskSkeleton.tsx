import { AskMark } from "@/components/brand/AskMark";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { MainAppBarSkeleton } from "@/components/navigation/MainAppBarSkeleton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { AskDisclaimer } from "./AskDisclaimer";
import { ASK_SUGGESTIONS } from "./ask-replies";

// Ask while it loads: the empty conversation as AskThread first shows it, with the input and suggestions as placeholders.
export function AskSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton
        title={
          <div className="flex items-center gap-3">
            <AskMark />
            <h1 className="text-heading">Ask</h1>
          </div>
        }
      />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-5 lg:min-h-chat">
            <MainAppBarSkeleton title="Ask" action={<ButtonSkeleton size="sm" icon />} />
            <div className="flex min-h-stage flex-col items-center justify-center gap-6 text-center">
              <Skeleton className="h-40 w-60 rounded-lg" />
              <div className="flex flex-col gap-2">
                <h2 className="text-status">What do you want to know?</h2>
                <p className="text-ink-2">Ask about any basket, stock or your portfolio.</p>
              </div>
              <div className="flex w-full max-w-152 flex-col gap-2">
                <Skeleton className="h-14 rounded-full" />
                <AskDisclaimer />
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {ASK_SUGGESTIONS.map((s) => (
                  <Skeleton key={s} className="flex h-9 flex-none items-center rounded-full px-3.5 text-small font-medium">
                    {s}
                  </Skeleton>
                ))}
              </div>
            </div>
            <div className="h-px max-lg:mb-28" />
          </div>
        }
        rail={
          <section className="flex flex-col gap-3">
            <SectionHead size="sm" title="Chats" action={<ButtonSkeleton size="sm" icon />} />
            <p className="text-small text-ink-2">Your chats from this visit show up here.</p>
          </section>
        }
      />
    </SkeletonPage>
  );
}
