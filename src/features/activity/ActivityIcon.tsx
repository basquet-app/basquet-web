import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

// The tinted chip each activity row and detail leads with.
export function ActivityIcon({ icon, large = false }: { icon: IconName; large?: boolean }) {
  return (
    <span aria-hidden className={cn("grid flex-none place-items-center rounded-full", large ? "size-16" : "size-10", ICON_TONES[icon] ?? NEUTRAL_TONE)}>
      <Glyph icon={icon} size={large ? 30 : 22} />
    </span>
  );
}
