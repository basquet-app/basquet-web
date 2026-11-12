"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { squarePhoto } from "@/lib/square-photo";
import { uploadPhoto } from "@/services/client/account";

// The pencil on your photo: pick an image, it's cropped square and uploaded, and the page shows it everywhere.
export function PhotoButton({ className }: { className?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const router = useRouter();

  async function picked(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Clear the choice so picking the same file again still fires.
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      await uploadPhoto(await squarePhoto(file));
      toast({ kind: "ok", title: "Photo updated" });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: errorMessage(error, "Couldn’t use that photo. Try a JPEG or PNG.") });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={picked} />
      <Button size="sm" icon="pencil" aria-label="Change photo" loading={busy} onClick={() => input.current?.click()} className={className} />
    </>
  );
}
