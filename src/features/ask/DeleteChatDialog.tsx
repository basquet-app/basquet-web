"use client";

import { useState } from "react";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { Button } from "@/components/ui/Button";
import type { RecentChat } from "./ask-replies";

type DeleteChatDialogProps = {
  chat: RecentChat | null;
  onClose: () => void;
  onDelete: (id: string) => Promise<void>;
};

// Deleting a chat removes it from every device, so it asks first.
export function DeleteChatDialog({ chat, onClose, onDelete }: DeleteChatDialogProps) {
  const [deleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);

  async function confirm() {
    if (!chat) return;
    setDeleting(true);
    setFailed(false);
    try {
      await onDelete(chat.id);
      onClose();
    } catch {
      setFailed(true);
    }
    setDeleting(false);
  }

  return (
    <StatusDialog
      open={chat !== null}
      onClose={onClose}
      dismissible={!deleting}
      kind="warn"
      icon="trash"
      title="Delete this chat?"
      description={failed ? "We couldn’t delete it just now. Try again in a moment." : "It’s removed from Ask on every device. This can’t be undone."}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose} disabled={deleting}>
            Cancel
          </Button>
          <Button size="lg" variant="danger" loading={deleting} onClick={confirm}>
            Delete
          </Button>
        </>
      }
    />
  );
}
