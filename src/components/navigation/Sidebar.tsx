import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/brand/Logo";
import { ProfileMenu } from "@/components/menus/ProfileMenu";
import { SignInButton } from "@/features/auth/SignInButton";
import { SIDEBAR_ITEMS } from "@/constants/nav";
import type { Person } from "@/types/person";
import { GiftPromo } from "./GiftPromo";
import { NavUnread } from "./NavUnread";
import { SidebarLink } from "./SidebarLink";

type SidebarProps = {
  me: Person;
  signedIn: boolean;
};

/** The sidebar's frame, shared with its loading skeleton. */
export const SIDEBAR = "sticky top-0 hidden h-dvh flex-col gap-7 overflow-y-auto border-r border-line bg-surface/45 px-4 pt-7 pb-5 lg:flex";

export function Sidebar({ me, signedIn }: SidebarProps) {
  return (
    <aside className={SIDEBAR}>
      <Link href="/" className="self-start rounded-sm px-2.5 focus-ring">
        <Logo size="lg" />
      </Link>
      <nav aria-label="Main" className="flex flex-col gap-1">
        {SIDEBAR_ITEMS.filter((item) => signedIn || !item.signedIn).map((item) => (
          <SidebarLink key={item.href} href={item.href}>
            <Icon name={item.icon} size={20} />
            {item.label}
            {item.href === "/notifications" ? <NavUnread inline /> : null}
          </SidebarLink>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-3">
        {signedIn ? <GiftPromo /> : null}
        {signedIn ? <ProfileMenu me={me} /> : <SignInButton block />}
      </div>
    </aside>
  );
}
