"use client";

import { useLoginWithEmail } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useFlow } from "@/hooks/useFlow";
import { useAuth } from "@/hooks/useAuth";
import { track } from "@/lib/observability/analytics";
import { safeNextPath } from "@/lib/safe-next";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CODE = /^\d{6}$/;

// Where to go after signing in: a same-site path from ?next=, never another origin.
const nextPath = () => safeNextPath(new URLSearchParams(window.location.search).get("next"), window.location.origin);

export type SignInOptions = {
  /** Where to go once signed in; the page's ?next= (or Home) when omitted. */
  next?: string;
  onDone?: () => void;
};

// Email, then the 6-digit code Privy sends; once signed in, the cookie is fresh and the page loads as you.
export function useEmailSignIn({ next, onDone }: SignInOptions = {}) {
  const { sendCode, loginWithCode } = useLoginWithEmail();
  const { ready, authenticated, refreshSession } = useAuth();
  const router = useRouter();
  const flow = useFlow<"email" | "sending" | "code" | "checking">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!ready || !authenticated) return;
    refreshSession().finally(() => {
      router.replace(next ? safeNextPath(next, window.location.origin) : nextPath());
      router.refresh();
      onDone?.();
    });
  }, [ready, authenticated, refreshSession, router, next, onDone]);

  async function send() {
    setError(undefined);
    if (!EMAIL.test(email)) return setError("Enter a valid email address.");
    flow.setStep("sending");
    try {
      await sendCode({ email });
      flow.setStep("code");
    } catch {
      flow.setStep("email");
      setError("We couldn’t send a code. Check the address and try again.");
    }
  }

  async function verify() {
    setError(undefined);
    if (!CODE.test(code.trim())) return setError("Enter the 6-digit code from the email.");
    flow.setStep("checking");
    try {
      await loginWithCode({ code: code.trim() });
      track("signed_in");
    } catch {
      flow.setStep("code");
      setError("That code didn’t work. Check it, or send a new one.");
    }
  }

  function restart() {
    setCode("");
    setError(undefined);
    flow.reset();
  }

  return { flow, email, setEmail, code, setCode, error, send, verify, restart };
}
