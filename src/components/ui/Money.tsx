import { cn } from "@/lib/cn";
import { splitMoney } from "@/lib/format";

type MoneyProps = {
  value: number;
  className?: string;
};

export function Money({ value, className }: MoneyProps) {
  const { whole, cents } = splitMoney(value);
  return (
    <span className={cn("tabular-nums", className)}>
      {whole}
      <span className="text-ink-2">.{cents}</span>
    </span>
  );
}
