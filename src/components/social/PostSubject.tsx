import Link from "next/link";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

type PostSubjectProps = {
  action: string;
  subject: Subject;
  preview: SubjectPreview;
};

const LINE = "flex max-w-full items-center gap-2 self-start text-small";

export function PostSubject({ action, subject, preview }: PostSubjectProps) {
  const body: ReactNode = (
    <>
      <Spheres items={preview.items} size={20} />
      <span className="truncate text-ink-2">
        {action} <span className="font-semibold text-ink">{subject.name}</span>
      </span>
      <Delta value={preview.returnPct} size="sm" className="flex-none" />
    </>
  );
  return preview.href ? (
    <Link href={preview.href} className={`${LINE} rounded-sm transition-colors hover:text-ink focus-ring`}>
      {body}
    </Link>
  ) : (
    <div className={LINE}>{body}</div>
  );
}
