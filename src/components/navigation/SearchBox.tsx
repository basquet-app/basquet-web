"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SearchModal } from "./SearchModal";

// Top-bar search: looks like a field, opens the search window on click or ⌘K / Ctrl+K.
export function SearchBox() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search baskets and stocks"
        className="flex h-11 w-full items-center gap-2.5 rounded-full bg-surface px-4 text-left text-control text-ink-2 shadow-hairline transition-colors hover:bg-glass-3 focus-ring"
      >
        <Icon name="search" size={18} className="text-ink-2" />
        <span className="flex-1">Search baskets and stocks</span>
        <kbd className="rounded-[6px] bg-glass-2 px-1.5 py-0.5 font-sans text-caption text-ink-3">⌘K</kbd>
      </button>
      <SearchModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
