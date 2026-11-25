import { Icon } from "@/components/ui/Icon";

const STEPS = ["Copy your address", "In your wallet or exchange, send USDC on the Base network", "It shows in your cash balance in about a minute"];

// How a transfer works, in three lines, with the one thing that can go wrong said plainly at the end.
export function DepositSteps() {
  return (
    <ol className="flex w-full flex-col gap-3 px-1 text-left">
      {STEPS.map((step, i) => (
        <li key={step} className="flex items-center gap-3">
          <span className="grid size-6 flex-none place-items-center rounded-full bg-glass-3 text-caption font-semibold">{i + 1}</span>
          <span className="min-w-0 flex-1 text-small text-ink-2">{step}</span>
        </li>
      ))}
      <li className="flex items-center gap-3">
        <span className="grid size-6 flex-none place-items-center text-down">
          <Icon name="alert" size={16} />
        </span>
        <span className="min-w-0 flex-1 text-small text-ink-2">Only USDC on Base. Other tokens or networks can be lost.</span>
      </li>
    </ol>
  );
}
