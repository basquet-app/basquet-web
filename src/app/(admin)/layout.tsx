import type { Metadata } from "next";
import { AdminSidebar } from "@/features/admin/AdminSidebar";
import { AdminTabs } from "@/features/admin/AdminTabs";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
// Read per request for the signed-in admin, so it streams rather than promising an instant navigation.
export const instant = false;

// The operator's own shell: admin sidebar on the left and the page using the full width, no centred container.
export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative isolate min-h-dvh lg:grid lg:grid-cols-app">
      <AdminSidebar />
      <main className="flex min-w-0 flex-col gap-6 px-4 pt-6 pb-16 sm:px-6 lg:px-10 lg:pt-8">
        <AdminTabs />
        {children}
      </main>
    </div>
  );
}
