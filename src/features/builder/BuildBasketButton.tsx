"use client";

import { Button } from "@/components/ui/Button";
import type { Stock } from "@/types/stock";
import { BuildBasketDialog } from "./BuildBasketDialog";
import { useBuilder } from "./useBuilder";

type BuildBasketButtonProps = {
  pool: Stock[];
  /** A stock to start with (a stock's own page); the button then says so instead of being a bare "+". */
  start?: Stock;
};

/** Opens Build a basket: the phone app bar "+" on Baskets, or a labelled button that starts with one stock picked. */
export function BuildBasketButton({ pool, start }: BuildBasketButtonProps) {
  const builder = useBuilder();
  return (
    <>
      {start ? (
        <Button variant="primary" size="sm" icon="plus" onClick={builder.start} className="self-start">
          Build a basket with {start.ticker}
        </Button>
      ) : (
        <Button variant="primary" size="sm" icon="plus" aria-label="Build your own basket" onClick={builder.start} />
      )}
      <BuildBasketDialog open={builder.open} onClose={builder.close} pool={pool} start={start} />
    </>
  );
}
