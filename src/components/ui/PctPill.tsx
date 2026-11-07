type PctPillProps = {
  value: number;
};

export function PctPill({ value }: PctPillProps) {
  return (
    <span className="inline-flex h-8 min-w-14 items-center justify-center rounded-full bg-glass-2 px-3 text-small font-semibold tabular-nums shadow-hairline">
      {value}%
    </span>
  );
}
