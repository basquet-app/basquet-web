import { TRADING_OFF } from "@/constants/copy";

function ScopeList({ title, items, tone }: { title: string; items: string[]; tone: "can" | "never" }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-small font-semibold text-ink">{title}</p>
      <ul className="flex flex-col gap-1">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-small text-ink-2">
            <span aria-hidden className={tone === "can" ? "text-lime" : "text-down"}>
              {tone === "can" ? "✓" : "✕"}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Exactly what approving lets Basquet's key do from the wallet, and what it never can, before anyone is asked to approve.
export function TradingScope() {
  return (
    <div className="flex flex-col gap-3 rounded-sm bg-glass-2 px-3.5 py-3 text-left">
      <p className="text-small text-ink-2">{TRADING_OFF.detail}</p>
      <ScopeList title="Basquet can" items={TRADING_OFF.can} tone="can" />
      <ScopeList title="Basquet can never" items={TRADING_OFF.never} tone="never" />
      <p className="text-small text-ink-3">{TRADING_OFF.note}</p>
    </div>
  );
}
