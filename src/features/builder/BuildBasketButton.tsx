"use client";

import { Button } from "@/components/ui/Button";
import type { Stock } from "@/types/stock";
import { BuildBasketDialog } from "./BuildBasketDialog";
import { useBuilder } from "./useBuilder";

/** Phone app bar "+" on Baskets: opens Build a basket (desktop has a labelled button in the toolbar). */
export function BuildBasketButton({ pool }: { pool: Stock[] }) {
  const builder = useBuilder();
  return (
    <>
      <Button variant="primary" size="sm" icon="plus" aria-label="Build your own basket" onClick={builder.start} />
      <BuildBasketDialog open={builder.open} onClose={builder.close} pool={pool} />
    </>
  );
}
