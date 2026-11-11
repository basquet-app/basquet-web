import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { GiftView } from "@/features/gifts/GiftView";

export const metadata: Metadata = { title: "Your gift", robots: { index: false } };

export default function GiftPage({ params }: PageProps<"/gift/[code]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full max-w-110" />}>
      <GiftView params={params} />
    </Suspense>
  );
}
