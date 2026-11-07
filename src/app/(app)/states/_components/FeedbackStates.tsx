"use client";

import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/toasts/Toast";
import { useToast } from "@/components/toasts/useToast";
import { StateSection } from "./StateSection";

export function FeedbackStates() {
  const toast = useToast();
  return (
    <StateSection title="Toasts" hint="Live toasts appear top right">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2.5">
          <Button variant="tertiary" icon="check" onClick={() => toast({ kind: "ok", title: "Bought $25 of Chip Kings", description: "Spread across 6 stocks. Gas-free." })}>
            Show success toast
          </Button>
          <Button variant="tertiary" icon="alert" onClick={() => toast({ kind: "err", title: "Couldn’t rebalance Coffee & Code", description: "Markets are moving fast. Try again in a minute." })}>
            Show error toast
          </Button>
        </div>
        <div className="flex flex-col gap-2.5">
          <Toast kind="ok" title="Gift sent to @leowatches" description="We’ll tell you when it’s claimed." />
          <Toast kind="err" title="Couldn’t send gift" description="Check your connection and try again." />
        </div>
      </div>
    </StateSection>
  );
}
