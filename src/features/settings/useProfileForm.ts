"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ApiError, errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { saveProfile } from "@/services/client/account";

const HANDLE = /^[a-zA-Z0-9_]{3,20}$/;
export const HANDLE_HINT = "3 to 20 letters, numbers or underscores";

// Your display name and username: edit, save to the backend, or put them back. Only what changed is sent.
export function useProfileForm(initial: { name: string; handle: string }) {
  const [saved, setSaved] = useState(initial);
  const [name, setName] = useState(initial.name);
  const [handle, setHandle] = useState(initial.handle);
  const [handleError, setHandleError] = useState<string>();
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const next = { name: name.trim(), handle: handle.trim().replace(/^@/, "").toLowerCase() };
  const dirty = next.name !== saved.name || next.handle !== saved.handle;

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!HANDLE.test(next.handle)) return setHandleError(HANDLE_HINT);
    setHandleError(undefined);
    setSaving(true);
    try {
      await saveProfile({ ...(next.name !== saved.name ? { name: next.name } : {}), ...(next.handle !== saved.handle ? { handle: next.handle } : {}) });
      setSaved(next);
      setHandle(next.handle);
      toast({ kind: "ok", title: "Profile saved" });
      router.refresh();
    } catch (error) {
      if (error instanceof ApiError && error.code === "handle_taken") setHandleError("That username is taken. Try another.");
      else toast({ kind: "err", title: "Couldn’t save your profile", description: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  function cancel() {
    setName(saved.name);
    setHandle(saved.handle);
    setHandleError(undefined);
  }

  return { name, setName, handle, setHandle, handleError, dirty, valid: !!next.name, saving, save, cancel };
}
