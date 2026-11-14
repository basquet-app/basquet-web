import type { ReactNode } from "react";
import { SignInButton } from "@/features/auth/SignInButton";

// A guest's balance is always $0, so it's shown blurred under a sign-in banner instead of as a real number.
export function GuestBlur({ guest, children }: { guest: boolean; children: ReactNode }) {
  if (!guest) return children;
  return (
    // Padding gives the blur room to fade out instead of being cut off under the top bar.
    <div className="relative pt-3">
      <div aria-hidden inert className="pointer-events-none blur-sm select-none">
        {children}
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-title font-semibold">Sign in to see more</p>
        <p className="max-w-80 text-ink-2">Your balance, baskets and returns show up here.</p>
        <SignInButton className="mt-1" />
      </div>
    </div>
  );
}
