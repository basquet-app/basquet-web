import type { ReactNode } from "react";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import type { TagTone } from "@/types/basket";
import { Icon } from "./Icon";

const TONES: Record<TagTone, string> = {
  neutral: "bg-glass-2 text-ink-2 shadow-hairline",
  accent: "bg-lime text-on-lime",
  up: "bg-up-soft text-up",
  down: "bg-down-soft text-down",
  pending: "bg-amber/15 text-amber",
};

type TagProps = {
  tone?: TagTone;
  icon?: IconName;
  children: ReactNode;
  className?: string;
};

export function Tag({ tone = "neutral", icon, children, className }: TagProps) {
  return (
    <span className={cn("inline-flex h-6.5 items-center gap-1 rounded-full px-2.5 text-caption font-semibold whitespace-nowrap", TONES[tone], className)}>
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </span>
  );
}
