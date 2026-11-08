"use client";

import { cn } from "@/lib/cn";

type TickSliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  className?: string;
};

// Drag a lime knob along a ruler of ticks: amounts, weights. A native range input, so keys and screen readers work.
export function TickSlider({ label, value, onChange, min, max, step, className }: TickSliderProps) {
  return (
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={Math.min(max, Math.max(min, value))}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn("range-ruler w-full", className)}
    />
  );
}
