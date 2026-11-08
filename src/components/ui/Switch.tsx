import { cn } from "@/lib/cn";
import { PRESSABLE } from "./motion";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  /** "sm" for compact side-column lists. */
  size?: "md" | "sm";
  /** Grey track with a lime knob when on, for lists where several switches sit together. */
  quiet?: boolean;
};

// "md" drops to the small size on phones, so every phone switch matches the compact design.
const SIZES = {
  md: { track: "h-6 w-10 sm:h-8 sm:w-13", knob: "size-4 sm:size-6", on: "translate-x-4 sm:translate-x-5" },
  sm: { track: "h-6 w-10", knob: "size-4", on: "translate-x-4" },
};

// Phones always use the quiet look (grey track, lime knob); the solid lime track starts at sm.
const SOLID = {
  trackOn: "bg-lime max-sm:bg-glass-3 max-sm:shadow-hairline",
  knobOn: "bg-on-lime max-sm:bg-lime",
  knobOff: "bg-ink max-sm:bg-ink-3",
};

export function Switch({ checked, onChange, label, disabled, size = "md", quiet = false }: SwitchProps) {
  const track = checked && !quiet ? SOLID.trackOn : "bg-glass-3 shadow-hairline hover:bg-glass-2";
  const knob = checked ? (quiet ? "bg-lime" : SOLID.knobOn) : quiet ? "bg-ink-3" : SOLID.knobOff;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn("flex flex-none items-center rounded-full p-1 focus-ring disabled:opacity-45", SIZES[size].track, PRESSABLE, track)}
    >
      <span className={cn("rounded-full transition duration-200 ease-snappy", SIZES[size].knob, knob, checked && SIZES[size].on)} />
    </button>
  );
}
