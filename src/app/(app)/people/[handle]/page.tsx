import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { PersonView } from "@/features/people/PersonView";
import { getPerson, listAllPeople } from "@/services/social";

export async function generateStaticParams() {
  const people = await listAllPeople();
  return people.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: PageProps<"/people/[handle]">): Promise<Metadata> {
  const person = await getPerson((await params).handle);
  return { title: person?.name ?? "Profile" };
}

export default function PersonPage({ params }: PageProps<"/people/[handle]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PersonView params={params} />
    </Suspense>
  );
}
