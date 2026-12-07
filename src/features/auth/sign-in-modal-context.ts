"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext } from "react";

type SignInModal = {
  /** Opens the sign-in modal; `next` is where to land afterwards (default: the page you are on). */
  open: (next?: string) => void;
};

export const SignInModalContext = createContext<SignInModal | null>(null);

// What a guest's "sign in" or guarded action calls: the modal over the page they are on, so they don't lose their place.
// Every page group mounts the provider; without one (a bare test render) it opens Home, where signing in is one tap.
export function useSignInPrompt() {
  const modal = useContext(SignInModalContext);
  const router = useRouter();
  return useCallback((next?: string) => (modal ? modal.open(next) : router.push("/")), [modal, router]);
}
