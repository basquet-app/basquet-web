import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

const SIZES = {
  sm: { box: "size-8", icon: 16 },
  md: { box: "size-10", icon: 20 },
};

export function AskMark({ size = "md" }: { size?: keyof typeof SIZES }) {
  return (
    <span aria-hidden className={cn("grid flex-none place-items-center rounded-full bg-lime text-on-lime", SIZES[size].box)}>
      <Icon name="sparkle" size={SIZES[size].icon} />
    </span>
  );
}
