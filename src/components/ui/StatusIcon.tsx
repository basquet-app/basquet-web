import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Glyph } from "./Glyph";

export type StatusKind = "ok" | "err" | "warn" | "info";

const KINDS: Record<StatusKind, string> = {
  ok: "bg-lime text-on-lime",
  err: "bg-down-soft text-down",
  warn: "bg-glass-2 text-ink shadow-hairline",
  info: "bg-glass-2 text-lime shadow-hairline",
};

const SIZES = {
  sm: { box: "size-9", icon: 18 },
  md: { box: "size-18", icon: 30 },
  lg: { box: "size-22", icon: 38 },
};

type StatusIconProps = {
  kind: StatusKind;
  icon: IconName;
  size?: keyof typeof SIZES;
};

export function StatusIcon({ kind, icon, size = "md" }: StatusIconProps) {
  return (
    <span aria-hidden className={cn("grid flex-none place-items-center rounded-full", KINDS[kind], SIZES[size].box)}>
      <Glyph icon={icon} size={SIZES[size].icon} />
    </span>
  );
}
