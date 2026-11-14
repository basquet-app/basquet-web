import { TextField } from "@/components/forms/TextField";
import type { Draft } from "./draft";

type DetailsStepProps = {
  draft: Draft;
  onChange: (draft: Draft) => void;
};

export function DetailsStep({ draft, onChange }: DetailsStepProps) {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Name" placeholder="e.g. Chip Kings" value={draft.name} maxLength={60} onChange={(e) => onChange({ ...draft, name: e.target.value })} />
      <TextField label="Description (optional)" placeholder="What ties these stocks together?" value={draft.description} onChange={(e) => onChange({ ...draft, description: e.target.value })} />
      <p className="text-small text-ink-2">Anyone can find, buy and copy your basket.</p>
    </div>
  );
}
