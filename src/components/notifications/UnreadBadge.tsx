/** Lime unread count on the bell's top-right corner; renders nothing at zero. */
export function UnreadBadge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span aria-hidden className="pointer-events-none absolute -top-0.5 -right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-lime px-1 text-tiny font-bold text-on-lime">
      {count}
    </span>
  );
}
