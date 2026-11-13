"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/api/browser";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { TextButton } from "@/components/ui/TextButton";

export type ModerationAction = { label: string; path: string; done: string; danger?: boolean };

// The admin's answers to a report, as text buttons at the end of its row. A destructive one asks once more before it runs;
// afterwards the page re-reads the queue, so a handled report disappears.
export function ModerationActions({ actions }: { actions: ModerationAction[] }) {
  const router = useRouter();
  const toast = useToast();
  const [asking, setAsking] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(action: ModerationAction) {
    if (action.danger && asking !== action.path) return setAsking(action.path);
    setBusy(true);
    try {
      await api(action.path, { method: "DELETE" });
      toast({ kind: "ok", title: action.done });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "That didn’t work", description: errorMessage(error) });
    } finally {
      setBusy(false);
      setAsking(null);
    }
  }

  return (
    <span className="flex items-center gap-3 text-small font-normal">
      {actions.map((action) => (
        <TextButton key={action.path} disabled={busy} className={action.danger ? "text-down" : undefined} onClick={() => run(action)}>
          {asking === action.path ? "Sure?" : action.label}
        </TextButton>
      ))}
    </span>
  );
}
