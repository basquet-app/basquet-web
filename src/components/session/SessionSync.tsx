"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";

// When the page was rendered for a different session than Privy holds (an expired cookie, a sign-out in another tab), refresh once.
export function SessionSync({ signedIn }: { signedIn: boolean }) {
  const { ready, authenticated, refreshSession } = useAuth();
  const router = useRouter();
  const done = useRef(false);
  useEffect(() => {
    if (!ready || done.current || authenticated === signedIn) return;
    done.current = true;
    (authenticated ? refreshSession() : Promise.resolve(null)).finally(() => router.refresh());
  }, [ready, authenticated, signedIn, refreshSession, router]);
  return null;
}
