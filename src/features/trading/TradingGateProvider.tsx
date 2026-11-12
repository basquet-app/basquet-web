"use client";

import { useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { TRADING_OFF } from "@/constants/copy";
import { useTradingOff } from "@/hooks/useSignedIn";
import { TradingGateContext } from "./trading-gate-context";
import { TurnOnTrading } from "./TurnOnTrading";

// Sell, rebalance, gifts and Ask plans all trade from the wallet too, so each asks here first: if trading hasn't been
// approved yet the approval opens as a dialog, which is only shown while trading is still off, so it closes once the approval lands.
export function TradingGateProvider({ children }: { children: ReactNode }) {
  const tradingOff = useTradingOff();
  const [open, setOpen] = useState(false);

  const allowed = () => {
    if (tradingOff) setOpen(true);
    return !tradingOff;
  };

  return (
    <TradingGateContext value={allowed}>
      {children}
      <Dialog open={open && !!tradingOff} onClose={() => setOpen(false)} label={TRADING_OFF.action}>
        <h2 className="text-status">{TRADING_OFF.action}</h2>
        <TurnOnTrading wallet={tradingOff?.wallet ?? null} />
      </Dialog>
    </TradingGateContext>
  );
}
