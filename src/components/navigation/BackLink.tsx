import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

type BackLinkProps = {
  href: string;
  children: string;
};

export function BackLink({ href, children }: BackLinkProps) {
  return (
    <Link href={href} className="-ml-1 inline-flex items-center gap-1 rounded-full py-1 pr-2 text-control font-medium text-ink-2 transition-colors hover:text-ink focus-ring">
      <Icon name="chevron-left" size={18} />
      {children}
    </Link>
  );
}
