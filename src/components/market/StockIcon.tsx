"use client";

import Image from "next/image";
import { useState } from "react";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { stockColor } from "@/lib/stock-color";
import { logoFor } from "@/services/media";
import type { StockColor } from "@/types/stock";
import { STOCK_ICON_SIZES, type StockIconSize } from "./stock-icon-sizes";

type StockIconProps = {
  ticker: string;
  color?: StockColor;
  size?: StockIconSize;
  letter?: boolean;
  className?: string;
};

export function StockIcon({ ticker, color, size = 40, letter = true, className }: StockIconProps) {
  const [broken, setBroken] = useState(false);
  const logo = broken ? undefined : logoFor(ticker);
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid flex-none place-items-center overflow-hidden rounded-full leading-none font-bold",
        logo ? "bg-logo" : cn("text-on-stock", STOCK_FILL[stockColor(ticker, color)]),
        STOCK_ICON_SIZES[size],
        className,
      )}
    >
      {logo ? (
        <Image src={logo} alt="" width={size} height={size} unoptimized className="size-full" onError={() => setBroken(true)} />
      ) : letter ? (
        ticker.charAt(0)
      ) : null}
    </span>
  );
}
