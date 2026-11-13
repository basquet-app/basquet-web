"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext } from "react";

type SignInModal = {
  /** Opens the sign-in modal; `next` is where to land afterwards (default: the page you are on). */
  open: (next?: string) => void;
};

export const SignInModalContext = createContext<SignInModal | null>(null);

// What a guest's "sign in" or guarded action calls: the modal over the page they are on, so they don't lose their place.
// Outside the app shell (no provider) it falls back to the sign-in page, returning to the same place afterwards.
export function useSignInPrompt() {
  const modal = useContext(SignInModalContext);
  const router = useRouter();
  const pathname = usePathname();
  return useCallback(
    (next?: string) => (modal ? modal.open(next) : router.push(`/sign-in?next=${encodeURIComponent(next ?? pathname)}`)),
    [modal, router, pathname],
  );
}
