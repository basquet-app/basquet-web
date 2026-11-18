import Link from "next/link";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

type PostSubjectProps = {
  subject: Subject;
  preview: SubjectPreview;
};

const CARD = "flex items-center gap-3 rounded-md bg-glass-2 p-3";

// The basket or stock a post is about, as an inset card like the app: logos, name and return; clicks through.
export function PostSubject({ subject, preview }: PostSubjectProps) {
  const body: ReactNode = (
    <>
      <Spheres items={preview.items} size={28} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-control font-semibold">{subject.name}</span>
        <Delta value={preview.returnPct} period={preview.period} size="sm" />
      </span>
    </>
  );
  return preview.href ? (
    <Link href={preview.href} className={`${CARD} transition-colors hover:bg-glass-3 focus-ring`}>
      {body}
    </Link>
  ) : (
    <div className={CARD}>{body}</div>
  );
}
