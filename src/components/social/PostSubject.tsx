import Link from "next/link";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

type PostSubjectProps = {
  subject: Subject;
  preview: SubjectPreview;
  /** Sits at the row's right edge, e.g. Copy. */
  action?: ReactNode;
};

const INNER = "flex min-w-0 flex-1 items-center gap-3";

// The basket or stock a post is about: logos, name, then what's in it and its return; clicks through, with Copy on the right.
export function PostSubject({ subject, preview, action }: PostSubjectProps) {
  const caption = preview.caption.replace(/^(Basket|Stock) · /, "");
  const body: ReactNode = (
    <>
      <Spheres items={preview.items} size={28} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-control font-semibold">{subject.name}</span>
        <span className="flex items-center gap-1.5 text-small text-ink-2">
          <span className="truncate">{caption}</span>
          <span aria-hidden>·</span>
          <Delta value={preview.returnPct} size="sm" />
        </span>
      </span>
    </>
  );
  return (
    <div className="flex items-center gap-3">
      {preview.href ? (
        <Link href={preview.href} className={`${INNER} -my-1 rounded-sm py-1 transition-opacity hover:opacity-80 focus-ring`}>
          {body}
        </Link>
      ) : (
        <div className={INNER}>{body}</div>
      )}
      {action}
    </div>
  );
}
