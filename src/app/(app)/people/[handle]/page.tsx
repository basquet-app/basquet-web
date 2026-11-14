import type { Metadata } from "next";
import { Suspense } from "react";
import { PersonSkeleton } from "@/features/people/PersonSkeleton";
import { PersonView } from "@/features/people/PersonView";
import { getProfile } from "@/services/social";

export async function generateMetadata({ params }: PageProps<"/people/[handle]">): Promise<Metadata> {
  const profile = await getProfile((await params).handle);
  return { title: profile?.person.name ?? "Profile" };
}

export default function PersonPage({ params }: PageProps<"/people/[handle]">) {
  return (
    <Suspense fallback={<PersonSkeleton />}>
      <PersonView params={params} />
    </Suspense>
  );
}
