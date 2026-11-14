import { Dialog } from "@/components/dialogs/Dialog";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { Button } from "@/components/ui/Button";

type PlanReviewDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  saving: boolean;
  title: string;
  rows: DetailRow[];
};

// The last look before a plan Ask drafted goes live: nothing starts until you tap Start recurring buy here.
export function PlanReviewDialog({ open, onClose, onConfirm, saving, title, rows }: PlanReviewDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} label="Review recurring buy">
      <span className="text-small font-semibold text-lime">Review recurring buy</span>
      <h2 className="text-status">{title}</h2>
      <DetailRows rows={rows} />
      <Button size="lg" block loading={saving} onClick={onConfirm} className="mt-2">
        Start recurring buy
      </Button>
      <p className="text-small text-ink-2">Pause or cancel any time from Portfolio.</p>
    </Dialog>
  );
}
