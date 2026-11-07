"use client";

import { useId, useMemo, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { TextField } from "@/components/forms/TextField";
import { Icon } from "@/components/ui/Icon";
import { useDismissable } from "@/hooks/useDismissable";
import { searchCatalog } from "@/services/search";
import { SearchResults } from "./SearchResults";

export function SearchBox() {
  const router = useRouter();
  const listId = useId();
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const hits = useMemo(() => searchCatalog(query), [query]);
  const showing = open && query.trim().length > 0;

  function reset() {
    setQuery("");
    setActive(0);
    setOpen(false);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!hits.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + hits.length) % hits.length);
    } else if (event.key === "Enter") {
      router.push(hits[active].href);
      reset();
    }
  }

  return (
    <div ref={ref} className="relative">
      <TextField
        aria-label="Search baskets and stocks"
        role="combobox"
        aria-expanded={showing}
        aria-controls={listId}
        aria-activedescendant={showing && hits.length ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder="Search baskets and stocks"
        prefix={<Icon name="search" size={18} />}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {showing ? <SearchResults id={listId} query={query.trim()} hits={hits} active={active} onHover={setActive} onPick={reset} /> : null}
    </div>
  );
}
