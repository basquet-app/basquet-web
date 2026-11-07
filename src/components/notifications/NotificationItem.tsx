import Link from "next/link";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { cn } from "@/lib/cn";
import type { AppNotification } from "@/types/notification";
import { Glyph } from "@/components/ui/Glyph";

type NotificationItemProps = {
  notification: AppNotification;
  onOpen?: () => void;
};

export function NotificationItem({ notification, onOpen }: NotificationItemProps) {
  const { icon, title, body, time, href, unread } = notification;
  return (
    <Link href={href} onClick={onOpen} className="flex items-start gap-3 rounded-md px-3 py-3 transition-colors hover:bg-glass-2 focus-ring">
      <span className={cn("grid size-10 flex-none place-items-center rounded-full", ICON_TONES[icon] ?? NEUTRAL_TONE)}>
        <Glyph icon={icon} />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-control", unread ? "font-semibold" : "font-medium text-ink-2")}>{title}</span>
        <span className="block text-small text-ink-2">{body}</span>
      </span>
      <span className="flex flex-none flex-col items-end gap-1.5 pt-0.5">
        <span className="text-caption text-ink-3">{time}</span>
        {unread ? <span aria-label="Unread" className="size-2 rounded-full bg-lime" /> : null}
      </span>
    </Link>
  );
}
