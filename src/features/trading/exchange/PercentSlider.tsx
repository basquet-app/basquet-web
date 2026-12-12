"use client";

type PercentSliderProps = {
  /** 0 to 100. */
  value: number;
  onChange: (percent: number) => void;
  disabled?: boolean;
  belowOne?: boolean;
};

// How much of what you can spend (or hold) this order uses, dragged like an exchange's slider; the lime fill is a progress bar under the thumb.
export function PercentSlider({ value, onChange, disabled, belowOne }: PercentSliderProps) {
  const label = belowOne ? "<1%" : `${value}%`;
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-5 flex-1 items-center">
        <progress aria-hidden value={value} max={100} className="pointer-events-none absolute inset-x-0 h-1 w-full appearance-none overflow-hidden rounded-full bg-glass-3 [&::-moz-progress-bar]:bg-lime [&::-webkit-progress-bar]:bg-glass-3 [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-lime" />
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          disabled={disabled}
          aria-label="Share of what you can use"
          aria-valuetext={label}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative h-5 w-full cursor-pointer range-thumb focus-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>
      <span className="w-11 text-right text-small font-semibold tabular-nums">{label}</span>
    </div>
  );
}
