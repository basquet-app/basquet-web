import { cn } from "@/lib/cn";
import { PRESSABLE } from "./motion";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  /** "sm" for compact side-column lists. */
  size?: "md" | "sm";
};

const SIZES = {
  md: { track: "h-8 w-13", knob: "size-6", on: "translate-x-5" },
  sm: { track: "h-6 w-10", knob: "size-4", on: "translate-x-4" },
};

export function Switch({ checked, onChange, label, disabled, size = "md" }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex flex-none items-center rounded-full p-1 focus-ring disabled:opacity-45",
        SIZES[size].track,
        PRESSABLE,
        checked ? "bg-lime" : "bg-glass-3 shadow-hairline hover:bg-glass-2",
      )}
    >
      <span className={cn("rounded-full transition duration-200 ease-snappy", SIZES[size].knob, checked ? cn(SIZES[size].on, "bg-on-lime") : "bg-ink")} />
    </button>
  );
}
