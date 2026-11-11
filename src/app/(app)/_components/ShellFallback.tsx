import { PageSkeleton } from "@/components/layout/PageSkeleton";

export function ShellFallback() {
  return (
    <div className="mx-auto w-full max-w-160 px-4 sm:px-6 lg:max-w-none lg:px-8">
      <PageSkeleton />
    </div>
  );
}
