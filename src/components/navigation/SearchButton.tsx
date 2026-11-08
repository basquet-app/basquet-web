"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SearchModal } from "./SearchModal";

/** Phone app bar search: an icon that opens the same search window as the desktop field. */
export function SearchButton({ size = "md" }: { size?: "sm" | "md" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tertiary" size={size} icon="search" aria-label="Search baskets and stocks" onClick={() => setOpen(true)} />
      <SearchModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
