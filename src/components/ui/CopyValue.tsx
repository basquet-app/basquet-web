"use client";

import { useToast } from "@/components/toasts/useToast";
import { Icon } from "@/components/ui/Icon";

const short = (value: string) => (value.length > 16 ? `${value.slice(0, 6)}…${value.slice(-4)}` : value);

// A shortened address, hash or id that copies in full when pressed.
export function CopyValue({ value, what }: { value: string; what: string }) {
  const toast = useToast();
  function copy() {
    navigator.clipboard?.writeText(value).catch(() => undefined);
    toast({ kind: "ok", title: `${what} copied` });
  }
  return (
    <button type="button" onClick={copy} aria-label={`Copy ${what}`} title={value} className="inline-flex items-center gap-1.5 rounded-sm font-semibold tabular-nums transition-opacity hover:opacity-70 focus-ring">
      {short(value)}
      <Icon name="copy" size={15} className="text-ink-3" />
    </button>
  );
}
