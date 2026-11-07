import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { PRESSABLE } from "@/components/ui/motion";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

export type ActionItem = {
  icon: IconName;
  label: string;
  href?: string;
  onSelect?: () => void;
};

const ITEM =
  "group relative flex min-w-0 flex-1 flex-col items-center gap-2 text-caption font-medium text-ink-2 transition-colors hover:text-ink focus-visible:outline-none " +
  "not-first:before:absolute not-first:before:inset-y-2.5 not-first:before:left-0 not-first:before:w-px not-first:before:bg-line";

function Bubble({ icon }: { icon: IconName }) {
  return (
    <span className={cn("grid size-11 place-items-center rounded-full text-ink shadow-outline-ink group-hover:bg-glass-2 group-focus-visible:shadow-focus", PRESSABLE)}>
      <Icon name={icon} />
    </span>
  );
}

export function ActionRow({ items, label = "Quick actions" }: { items: ActionItem[]; label?: string }) {
  return (
    <div role="group" aria-label={label} className="glass glass-rim flex rounded-lg px-1 py-4">
      {items.map((item) =>
        item.href ? (
          <Link key={item.label} href={item.href} className={ITEM}>
            <Bubble icon={item.icon} />
            {item.label}
          </Link>
        ) : (
          <button key={item.label} type="button" onClick={item.onSelect} className={ITEM}>
            <Bubble icon={item.icon} />
            {item.label}
          </button>
        ),
      )}
    </div>
  );
}
