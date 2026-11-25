import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type CheckboxRowProps = { checked: boolean; onChange: (checked: boolean) => void; title: string; detail?: string };

// A statement you confirm (a switch reads as a setting): the whole row ticks the box, hairline when empty, lime with a check when ticked.
export function CheckboxRow({ checked, onChange, title, detail }: CheckboxRowProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-sm focus-within-ring">
      <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span aria-hidden className={cn("grid size-6 flex-none place-items-center rounded-xs border", checked ? "border-lime bg-lime text-on-lime" : "border-line bg-glass-3")}>
        {checked ? <Icon name="check" size={16} /> : null}
      </span>
      <span className="min-w-0">
        <span className="block text-control font-semibold">{title}</span>
        {detail ? <span className="block text-small text-ink-2">{detail}</span> : null}
      </span>
    </label>
  );
}
