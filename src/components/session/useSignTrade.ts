"use client";

import { useAuthorizationSignature, type User } from "@privy-io/react-auth";
import { useCallback } from "react";
import { api } from "@/api/browser";
import type { OrderDto } from "@/api/types";
import { PRIVY_APP_ID } from "@/constants/env";
import type { StockTokens } from "@/lib/stock-tokens";
import { reviewPages, reviewTrade, validExpiry, toMicros, type TradeIntent } from "@/lib/trade-batch";

type Account = { type?: string; walletClientType?: string; chainType?: string; id?: string | null; address?: string };

// Signs the trade the person just placed, for a wallet without Basquet's key: checks it really is their trade, signs the exact
// Privy request with their own key, and hands the signature back for our server to send with gas sponsored.
export function useSignTrade(user: User | null) {
  const { generateAuthorizationSignature } = useAuthorizationSignature();
  return useCallback(
    async (order: OrderDto, intent?: TradeIntent) => {
      const toSign = order.toSign ? JSON.parse(JSON.stringify(order.toSign)) as NonNullable<OrderDto["toSign"]> : null;
      if (!toSign) return;
      const accounts = (user?.linkedAccounts ?? []) as Account[];
      const wallet = accounts.find((a) => a.type === "wallet" && a.walletClientType === "privy" && a.chainType === "ethereum");
      if (!wallet?.id || !wallet.address) throw new Error("sign_no_wallet");
      if (toSign.url !== `https://auth.privy.io/api/v1/wallets/${wallet.id}/rpc`) throw new Error("sign_wrong_wallet");
      const side = toSign.executionId === order.id + ":buy" ? "buy" : toSign.executionId === order.id + ":sell" ? "sell" : null;
      if (!side || toSign.idempotencyKey !== toSign.executionId || (intent && (intent.kind !== order.kind || intent.basketId !== order.basketId)) ||
          (order.kind !== "rebalance" && side !== (order.kind === "buy" ? "buy" : "sell"))) throw new Error("sign_not_a_trade");
      const assets = await fetch("/wallet-assets", { credentials: "omit", signal: AbortSignal.timeout(10000) });
      if (!assets.ok) throw new Error("Could not verify the trade assets");
      const tokens: StockTokens = await assets.json();
      const summary = reviewTrade(toSign.body, wallet.address, order.fee ? toMicros(order.fee.amount) : null, tokens, side, intent);
      if (!summary) throw new Error("sign_not_a_trade");
      if (!reviewPages(summary).every(page => window.confirm("Confirm this trade on Base\n\n" + page))) throw new Error("Trade confirmation cancelled");
      if (!validExpiry(toSign.expiry)) throw new Error("Trade confirmation expired");
      const headers = { "privy-app-id": PRIVY_APP_ID, "privy-idempotency-key": toSign.idempotencyKey, "privy-request-expiry": toSign.expiry };
      const { signature } = await generateAuthorizationSignature({ version: 1, method: "POST", url: toSign.url, body: toSign.body, headers });
      await api(`/orders/${encodeURIComponent(order.id)}/signature`, { method: "POST", body: { executionId: toSign.executionId, signature } });
    },
    [user, generateAuthorizationSignature],
  );
}
