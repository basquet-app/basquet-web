"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, errorMessage } from "@/api/client";
import { track } from "@/lib/observability/analytics";
import { confirmEligibility, saveProfile } from "@/services/client/account";

const HANDLE = /^[a-zA-Z0-9_]{3,20}$/;

type WelcomeOptions = { name: string; needsProfile: boolean };

// Name and handle (first sign-in only), then where you live; a US person can still browse but not trade.
export function useWelcome({ name: initialName, needsProfile }: WelcomeOptions) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [handle, setHandle] = useState("");
  const [country, setCountry] = useState("");
  const [notUs, setNotUs] = useState(false);
  const [errors, setErrors] = useState<{ handle?: string; form?: string }>({});
  const [saving, setSaving] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const cleanHandle = handle.trim().replace(/^@/, "");
  const ready = (!needsProfile || (name.trim().length > 0 && HANDLE.test(cleanHandle))) && country !== "";

  // Back to where they came from (a gift link, say), but only to a page on this site.
  function enter() {
    const next = new URLSearchParams(window.location.search).get("next");
    router.replace(next?.startsWith("/") && !next.startsWith("//") ? next : "/");
    router.refresh();
  }

  async function submit() {
    setErrors({});
    setSaving(true);
    try {
      if (needsProfile) {
        await saveProfile({ name: name.trim(), handle: cleanHandle });
        track("handle_chosen");
      }
      const result = await confirmEligibility(country, notUs);
      if (result === "not_eligible") return setBlocked(true);
      enter();
    } catch (error) {
      if (error instanceof ApiError && error.code === "handle_taken") setErrors({ handle: "That handle is taken. Try another." });
      else setErrors({ form: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return { name, setName, handle, setHandle, country, setCountry, notUs, setNotUs, errors, saving, blocked, ready, submit, enter };
}
