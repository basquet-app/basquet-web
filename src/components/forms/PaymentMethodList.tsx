import { BrandIcon } from "@/components/ui/BrandIcon";
import { Icon } from "@/components/ui/Icon";
import { Radio } from "@/components/ui/Radio";
import type { PaymentMethod, PaymentMethodId } from "@/constants/payment-methods";
import { cn } from "@/lib/cn";

type PaymentMethodListProps = {
  methods: PaymentMethod[];
  value: PaymentMethodId;
  onChange: (id: PaymentMethodId) => void;
};

export function PaymentMethodList({ methods, value, onChange }: PaymentMethodListProps) {
  return (
    <div role="radiogroup" aria-label="Pay with" className="flex w-full flex-col rounded-md bg-glass-2 text-left shadow-hairline">
      {methods.map((m) => (
        <button
          key={m.id}
          type="button"
          role="radio"
          aria-checked={m.id === value}
          onClick={() => onChange(m.id)}
          className={cn(
            "flex min-h-15 items-center gap-3 px-4 py-2.5 text-left transition-colors first:rounded-t-md last:rounded-b-md hover:bg-glass-3 focus-ring",
            "not-first:border-t not-first:border-line",
          )}
        >
          <span className="grid size-10 flex-none place-items-center rounded-full bg-glass-2 text-ink shadow-hairline">
            {m.icon ? <Icon name={m.icon} /> : <BrandIcon name="apple" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-lead font-semibold">{m.title}</span>
            <span className={cn("block truncate text-small", m.tone === "down" ? "text-down" : "text-ink-2")}>{m.detail}</span>
          </span>
          <Radio checked={m.id === value} />
        </button>
      ))}
    </div>
  );
}
