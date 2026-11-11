import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { WelcomeGate } from "@/features/welcome/WelcomeGate";

export const metadata: Metadata = { title: "Welcome", robots: { index: false } };

export default function WelcomePage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full max-w-110" />}>
      <WelcomeGate />
    </Suspense>
  );
}
