import { TextField } from "@/components/forms/TextField";
import { Switch } from "@/components/ui/Switch";
import type { Draft } from "./BasketDraftPanel";

type DetailsStepProps = {
  draft: Draft;
  onChange: (draft: Draft) => void;
};

export function DetailsStep({ draft, onChange }: DetailsStepProps) {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Name" value={draft.name} onChange={(e) => onChange({ ...draft, name: e.target.value })} />
      <TextField label="Description" placeholder="What ties these stocks together?" value={draft.description} onChange={(e) => onChange({ ...draft, description: e.target.value })} />
      <div className="flex items-center justify-between gap-3 pt-1">
        <span>
          <span className="block text-control font-semibold">Public</span>
          <span className="block text-small text-ink-2">Anyone can find and copy it</span>
        </span>
        <Switch label="Public basket" checked={draft.isPublic} onChange={(isPublic) => onChange({ ...draft, isPublic })} />
      </div>
    </div>
  );
}
