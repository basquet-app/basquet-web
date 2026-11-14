"use client";

import { Dialog } from "@/components/dialogs/Dialog";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { DELETE_BLOCKERS, DELETE_KEEPS, DELETE_REMOVES, DELETE_WORD } from "@/constants/account-deletion";
import type { useDeleteAccount } from "./useDeleteAccount";

type DeleteAccountDialogProps = { open: boolean; onClose: () => void; deletion: ReturnType<typeof useDeleteAccount> };

const LIST = "flex list-disc flex-col gap-1 pl-5 text-small text-ink-2";

// What goes, what stays, and a typed DELETE so it can't happen by accident; anything still to settle is listed in plain words.
export function DeleteAccountDialog({ open, onClose, deletion }: DeleteAccountDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} label="Delete account" dismissible={!deletion.deleting}>
      <h2 className="text-status">Delete your account?</h2>
      <div className="flex flex-col gap-2 text-left">
        <p className="text-small font-semibold">We remove</p>
        <ul className={LIST}>
          {DELETE_REMOVES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="text-small text-ink-2">{DELETE_KEEPS}</p>
      </div>
      {deletion.blockers.length ? (
        <div role="alert" className="flex flex-col gap-2 rounded-sm bg-glass-2 px-3.5 py-3 text-left">
          <p className="text-small font-semibold">Before you can delete it</p>
          <ul className={LIST}>
            {deletion.blockers.map((reason) => (
              <li key={reason}>{DELETE_BLOCKERS[reason] ?? "Something is still in progress. Try again in a few minutes."}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {deletion.error ? <p role="alert" className="text-left text-small text-down">{deletion.error}</p> : null}
      <TextField label={`Type ${DELETE_WORD} to confirm`} autoCapitalize="characters" autoComplete="off" value={deletion.typed} onChange={(e) => deletion.setTyped(e.target.value)} className="w-full text-left" />
      <Button size="lg" block variant="danger" disabled={!deletion.ready} loading={deletion.deleting} onClick={deletion.confirm}>
        Delete my account
      </Button>
    </Dialog>
  );
}
