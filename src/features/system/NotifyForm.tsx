"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/useToast";

export function NotifyForm() {
  const [email, setEmail] = useState("");
  const toast = useToast();
  function submit(event: FormEvent) {
    event.preventDefault();
    toast({ kind: "ok", title: "You’re on the list", description: `We’ll email ${email} at launch.` });
    setEmail("");
  }
  return (
    <form onSubmit={submit} className="mt-2 flex w-full max-w-115 items-end gap-2.5 text-left">
      <TextField label="Email" type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-1" />
      <Button type="submit" size="md">Notify me</Button>
    </form>
  );
}
