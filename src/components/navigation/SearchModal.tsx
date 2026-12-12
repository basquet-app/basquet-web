"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@/components/dialogs/Dialog";
import { TextField } from "@/components/forms/TextField";
import { Icon } from "@/components/ui/Icon";
import { useSearch } from "@/hooks/useSearch";
import { SearchResults } from "./SearchResults";

type SearchModalProps = {
  open: boolean;
  onClose: () => void;
};

// Search window: type to filter baskets and stocks, arrows to move, Enter to open.
export function SearchModal({ open, onClose }: SearchModalProps) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  // Empty field: trending baskets, so the window is useful before you type.
  const results = useSearch(query, open);
  const hits = results ?? [];
  const typed = query.trim().length > 0;

  function close() {
    setQuery("");
    setActive(0);
    onClose();
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!hits.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + hits.length) % hits.length);
    } else if (event.key === "Enter" && hits[active]) {
      event.preventDefault();
      if (event.nativeEvent.isComposing) return;
      close();
      router.push(hits[active].href);
    }
  }

  return (
    <Dialog open={open} onClose={close} label="Search" size="md" hideClose focusField>
      <TextField
        aria-label="Search baskets, stocks and people"
        role="combobox"
        aria-expanded={hits.length > 0}
        aria-controls={listId}
        aria-activedescendant={hits.length ? `${listId}-${active}` : undefined}
        autoComplete="off"
        autoFocus
        placeholder="Search baskets, stocks and people"
        prefix={<Icon name="search" size={18} />}
        suffix={<kbd className="max-sm:hidden rounded-sm bg-glass-2 px-1.5 py-0.5 font-sans text-caption text-ink-3 shadow-hairline">esc</kbd>}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={onKeyDown}
      />
      <SearchResults inline id={listId} query={typed ? query.trim() : ""} hits={results} active={active} onHover={setActive} onPick={close} />
    </Dialog>
  );
}
