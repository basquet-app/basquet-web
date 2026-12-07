import { SystemPage } from "@/components/layout/SystemPage";
import { SignInModalProvider } from "@/features/auth/SignInModalProvider";

// Gift claims and the welcome step sign in with the same dialog as the app.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <SignInModalProvider>
      <SystemPage>{children}</SystemPage>
    </SignInModalProvider>
  );
}
