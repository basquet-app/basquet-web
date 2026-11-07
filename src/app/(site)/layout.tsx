import { SystemPage } from "@/components/layout/SystemPage";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SystemPage>{children}</SystemPage>;
}
