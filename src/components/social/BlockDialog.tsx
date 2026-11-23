"use client";

import { useState } from "react";
import { errorMessage } from "@/api/client";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { atHandle } from "@/lib/identity";
import { useModeration } from "./useModeration";

type BlockDialogProps = {
  /** Who to block; null keeps the dialog closed. */
  handle: string | null;
  onClose: () => void;
  /** After the block, e.g. a profile leaves for the feed. */
  onBlocked?: () => void;
};

// Blocking unfollows both ways and hides each other's posts, so it asks once first.
export function BlockDialog({ handle, onClose, onBlocked }: BlockDialogProps) {
  const { block } = useModeration();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function confirm() {
    if (!handle) return;
    setBusy(true);
    try {
      await block(handle);
      onClose();
      onBlocked?.();
    } catch (e) {
      toast({ kind: "err", title: "Couldn’t block", description: errorMessage(e) });
    }
    setBusy(false);
  }

  return (
    <StatusDialog
      open={handle !== null}
      onClose={onClose}
      dismissible={!busy}
      kind="warn"
      icon="lock"
      title={`Block ${atHandle(handle ?? "")}?`}
      description="You won’t see each other’s posts, and you’ll stop following each other."
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button size="lg" variant="danger" loading={busy} onClick={confirm}>
            Block
          </Button>
        </>
      }
    />
  );
}
