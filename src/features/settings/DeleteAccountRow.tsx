"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { DeleteAccountDialog } from "./DeleteAccountDialog";
import { SettingsRow } from "./SettingsRow";
import { useDeleteAccount } from "./useDeleteAccount";

export function DeleteAccountRow() {
  const [open, setOpen] = useState(false);
  const deletion = useDeleteAccount();
  function close() {
    setOpen(false);
    deletion.reset();
  }
  return (
    <>
      <SettingsRow
        icon="alert"
        danger
        title="Delete account"
        detail="Remove your profile, posts and follows"
        end={
          <Button variant="ghost" size="sm" className="text-down" onClick={() => setOpen(true)}>
            Delete
          </Button>
        }
      />
      <DeleteAccountDialog open={open} onClose={close} deletion={deletion} />
    </>
  );
}
