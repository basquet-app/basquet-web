"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type ComposerProps = {
  label: string;
  placeholder: string;
  leading?: ReactNode;
  submitLabel?: string;
  onSubmit?: (text: string) => void;
  /** Called when Escape is pressed in the field. */
  onCancel?: () => void;
  busy?: boolean;
  autoFocus?: boolean;
  /** Outline only, no glass fill. */
  plain?: boolean;
  className?: string;
};

export function Composer({ label, placeholder, leading, submitLabel, onSubmit, onCancel, busy, autoFocus, plain, className }: ComposerProps) {
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const canSend = Boolean(text.trim()) && !busy;
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!canSend) return;
    onSubmit?.(text.trim());
    setText("");
    input.current?.focus();
  }
  return (
    <form onSubmit={submit} className={cn("flex items-center gap-3 rounded-full py-2 pr-2 pl-5 focus-within-ring", plain ? "border border-line" : "glass glass-rim", leading && "pl-2", className)}>
      {leading}
      <input
        ref={input}
        autoFocus={autoFocus}
        aria-label={label}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && onCancel) onCancel();
        }}
        className="min-w-0 flex-1 bg-transparent text-body outline-none placeholder:text-ink-3"
      />
      {submitLabel ? (
        <Button type="submit" size="sm" disabled={!canSend}>
          {submitLabel}
        </Button>
      ) : (
        <button
          type="submit"
          aria-label="Send"
          disabled={!canSend}
          className="grid size-10 flex-none place-items-center rounded-full bg-lime text-on-lime transition-colors hover:bg-lime-strong focus-ring disabled:opacity-45"
        >
          <Icon name="arrow-up" />
        </button>
      )}
    </form>
  );
}
