// Metal palettes for the top three ranks, used as SVG gradient stops.
export const PODIUM_TIERS = {
  1: { key: "gold", light: "#fbe7a1", mid: "#e2b33f", dark: "#a9791a", ink: "#4a3305", label: "1st place" },
  2: { key: "silver", light: "#f5f6f8", mid: "#c3c8d0", dark: "#878d97", ink: "#2b2e33", label: "2nd place" },
  3: { key: "bronze", light: "#f4c7a0", mid: "#c98250", dark: "#8a4f26", ink: "#3d1f0a", label: "3rd place" },
} as const;

export type PodiumRank = keyof typeof PODIUM_TIERS;

export function isPodiumRank(rank: number): rank is PodiumRank {
  return rank in PODIUM_TIERS;
}
