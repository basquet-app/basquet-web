"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { StockDto } from "@/api/types";
import { toMoney } from "@/api/mappers";

export type Quote = { price: number; change: number; name?: string };
type Quotes = Record<string, Quote>;

const LivePrices = createContext<Quotes>({});
// The backend reads pool prices every 15 seconds; this only asks while the stream is down.
const POLL_MS = 15_000;

export const toQuotes = (stocks: StockDto[]): Quotes => Object.fromEntries(stocks.map((s) => [s.ticker, { price: toMoney(s.price), change: s.change, name: s.name }]));

// One live connection to /stream/prices while the tab is in front (through our own /api, which proxies to the backend), so every
// price on the page updates in place. Closed in the background; polling covers the time the stream is down.
export function LivePricesProvider({ children }: { children: ReactNode }) {
  const [quotes, setQuotes] = useState<Quotes>({});

  useEffect(() => {
    let source: EventSource | null = null;
    let open = false;
    const apply = (data: string) => {
      try {
        setQuotes(toQuotes((JSON.parse(data) as { stocks: StockDto[] }).stocks));
      } catch {
        // A malformed event is skipped; the next one replaces it.
      }
    };
    const start = () => {
      if (source || document.visibilityState !== "visible") return;
      source = new EventSource("/api/stream/prices");
      source.onopen = () => (open = true);
      source.onerror = () => (open = false);
      source.onmessage = (event) => apply(event.data);
    };
    const stop = () => {
      source?.close();
      source = null;
      open = false;
    };
    const visibility = () => (document.visibilityState === "visible" ? start() : stop());
    const poll = setInterval(() => {
      if (!open && document.visibilityState === "visible") fetch("/api/stocks", { cache: "no-store" }).then((r) => r.text()).then(apply, () => undefined);
    }, POLL_MS);
    start();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      clearInterval(poll);
      stop();
    };
  }, []);

  return <LivePrices.Provider value={quotes}>{children}</LivePrices.Provider>;
}

// Every live quote the stream has sent so far, by ticker; empty until the first one arrives.
export function useQuotes(): Quotes {
  return useContext(LivePrices);
}

// The latest price and today's move for a stock: live once the stream has sent one, the page's own until then.
export function useQuote(ticker: string, initial: Quote): Quote {
  return useContext(LivePrices)[ticker] ?? initial;
}
