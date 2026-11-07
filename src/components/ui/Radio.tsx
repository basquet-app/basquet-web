import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type RadioProps = {
  checked: boolean;
};

export function Radio({ checked }: RadioProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-6 flex-none place-items-center rounded-full",
        checked ? "bg-lime text-on-lime" : "shadow-outline",
      )}
    >
      {checked ? <Icon name="check" size={14} strokeWidth={2.2} /> : null}
    </span>
  );
}
