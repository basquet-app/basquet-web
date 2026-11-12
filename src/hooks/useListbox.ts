"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useDismissable } from "./useDismissable";

type Option = { value: string; label: string };

// Pick-one list behaviour for a custom select: open and close, arrow keys, Home and End, type a letter to jump, Enter to choose.
// Focus stays on the button; the highlighted row is announced through aria-activedescendant.
export function useListbox(options: Option[], value: string | undefined, onChange: (value: string) => void) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const listRef = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const selected = options.findIndex((o) => o.value === value);
  const [active, setActive] = useState(-1);

  function highlight(index: number) {
    setActive(index);
    listRef.current?.children[index]?.scrollIntoView({ block: "nearest" });
  }

  function show() {
    setOpen(true);
    const start = Math.max(selected, 0);
    setActive(start);
    // The list isn't in the page until the next frame; then bring the current choice into view.
    requestAnimationFrame(() => listRef.current?.children[start]?.scrollIntoView({ block: "center" }));
  }

  function choose(index: number) {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  }

  // Letters typed within half a second build up a prefix ("in" jumps to India, not Iceland).
  function jumpTo(key: string) {
    const now = Date.now();
    typed.current = { text: now - typed.current.at < 500 ? typed.current.text + key : key, at: now };
    const match = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text.toLowerCase()));
    if (match >= 0) highlight(match);
  }

  function onKeyDown(event: KeyboardEvent) {
    const last = options.length - 1;
    const moves: Record<string, number> = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last };
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        show();
      }
      return;
    }
    if (event.key in moves) {
      event.preventDefault();
      highlight(moves[event.key] ?? 0);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Tab") {
      setOpen(false);
    } else if (event.key.length === 1) {
      jumpTo(event.key);
    }
  }

  return { open, ref, listRef, active, selected, toggle: () => (open ? setOpen(false) : show()), choose, highlight: setActive, onKeyDown };
}
