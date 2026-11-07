import { cn } from "@/lib/cn";
import { PRESSABLE } from "./motion";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
};

export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex h-8 w-13 flex-none items-center rounded-full p-1 focus-ring disabled:opacity-45",
        PRESSABLE,
        checked ? "bg-lime" : "bg-glass-3 shadow-hairline hover:bg-glass-2",
      )}
    >
      <span className={cn("size-6 rounded-full transition duration-200 ease-snappy", checked ? "translate-x-5 bg-on-lime" : "bg-ink")} />
    </button>
  );
}
