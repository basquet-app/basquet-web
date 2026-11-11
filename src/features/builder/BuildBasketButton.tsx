"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Stock } from "@/types/stock";
import { BuildBasketDialog } from "./BuildBasketDialog";

/** Phone app bar "+" on Baskets: opens Build a basket (desktop has a labelled button in the toolbar). */
export function BuildBasketButton({ pool }: { pool: Stock[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" size="sm" icon="plus" aria-label="Build your own basket" onClick={() => setOpen(true)} />
      <BuildBasketDialog open={open} onClose={() => setOpen(false)} pool={pool} />
    </>
  );
}
