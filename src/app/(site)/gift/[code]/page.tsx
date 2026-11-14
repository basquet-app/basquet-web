import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { GiftView } from "@/features/gifts/GiftView";

const description = "Someone sent you a basket of tokenized stocks. Claim it free on Basquet.";
export const metadata: Metadata = {
  title: "Your gift",
  description,
  robots: { index: false },
  openGraph: { title: "You've got a gift on Basquet", description },
  twitter: { title: "You've got a gift on Basquet", description },
};

export default function GiftPage({ params }: PageProps<"/gift/[code]">) {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full max-w-110" />}>
      <GiftView params={params} />
    </Suspense>
  );
}
