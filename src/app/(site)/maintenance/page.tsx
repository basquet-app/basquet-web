import type { Metadata } from "next";
import { EmptyState } from "@/components/data-display/EmptyState";
import { ToastButton } from "@/components/toasts/ToastButton";

export const metadata: Metadata = { title: "Back soon" };

const PROGRESS = 64;

export default function MaintenancePage() {
  return (
    <EmptyState
      size="page"
      kind="info"
      icon="wrench"
      kicker="Scheduled upgrade"
      title="Back in about 20 minutes"
      description="We’re upgrading trading. Your baskets still follow the market, and recurring buys will run as soon as we’re back."
      actions={<ToastButton size="lg" variant="tertiary" icon="bell" toast={{ kind: "ok", title: "We’ll email you when it’s back" }}>Notify me when it’s back</ToastButton>}
    >
      <div role="progressbar" aria-valuenow={PROGRESS} aria-valuemin={0} aria-valuemax={100} aria-label="Upgrade progress" className="mt-4 h-2 w-full max-w-90 overflow-hidden rounded-full bg-glass-2">
        <span className="block h-full w-16/25 rounded-full bg-lime" />
      </div>
      <p className="text-small text-ink-3">Started 2:00 PM · Done around 2:30 PM ET</p>
    </EmptyState>
  );
}
