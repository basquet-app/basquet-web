"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { saveProfile } from "@/services/client/account";

// Your display name: edit, save to the backend, or put it back.
export function useProfileForm(initial: string) {
  const [saved, setSaved] = useState(initial);
  const [name, setName] = useState(initial);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const router = useRouter();

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      await saveProfile({ name: name.trim() });
      setSaved(name.trim());
      toast({ kind: "ok", title: "Profile saved" });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t save your profile", description: errorMessage(error) });
    } finally {
      setSaving(false);
    }
  }

  return { name, setName, dirty: name !== saved, saving, save, cancel: () => setName(saved) };
}
