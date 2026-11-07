"use client";

import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/forms/TextField";
import { StatusDialog } from "@/components/dialogs/StatusDialog";

type SessionExpiredDialogProps = {
  open: boolean;
  onClose: () => void;
  email: string;
};

export function SessionExpiredDialog({ open, onClose, email }: SessionExpiredDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      dismissible={false}
      kind="warn"
      icon="lock"
      title="Signed out for your safety"
      description="You’ve been away for a while. Sign in again to keep trading."
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>Not you?</Button>
          <Button size="lg" onClick={onClose}>Send code</Button>
        </>
      }
    >
      <TextField label="Email" defaultValue={email} className="w-full text-left" />
    </StatusDialog>
  );
}
