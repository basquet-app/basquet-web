import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SidebarLink } from "@/components/navigation/SidebarLink";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_NAV } from "@/constants/admin-sections";

// Like the app's sidebar, but its links are the admin's pages, with the way back to the app at the bottom.
export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col gap-7 overflow-y-auto border-r border-line bg-canvas/60 px-4 pt-7 pb-6 lg:flex">
      <Link href="/admin" className="flex items-center gap-2 self-start rounded-sm px-2.5 focus-ring">
        <Logo size="md" />
        <span className="text-small font-medium text-ink-3">Admin</span>
      </Link>
      <nav aria-label="Admin" className="flex flex-col gap-1">
        {ADMIN_NAV.map((item) => (
          <SidebarLink key={item.href} href={item.href} exact={item.href === "/admin"}>
            <Icon name={item.icon} />
            {item.label}
          </SidebarLink>
        ))}
      </nav>
      <div className="mt-auto">
        <SidebarLink href="/">
          <Icon name="chevron-left" />
          Back to app
        </SidebarLink>
      </div>
    </aside>
  );
}
