import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/brand/Logo";
import { SITE_LINKS } from "@/constants/nav";
import { SignInButton } from "@/features/auth/SignInButton";

export function SiteNav() {
  return (
    <header className="flex h-18 items-center justify-between gap-4 lg:h-23">
      <Link href="/" className="rounded-sm focus-ring">
        <Logo size="lg" />
      </Link>
      <nav aria-label="Site" className="hidden gap-9 text-body font-medium text-ink-2 lg:flex">
        {SITE_LINKS.map((label) => (
          <Link key={label} href="/baskets" className="rounded-sm transition-colors hover:text-ink focus-ring">
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex gap-2.5">
        <SignInButton variant="tertiary" className="hidden sm:inline-flex" />
        <ButtonLink href="/">Open app</ButtonLink>
      </div>
    </header>
  );
}
