// One stock's share of a basket you hold, by its target weight (a percent), rounded down to the cent so Max never asks for more.
export const stockShare = (held: number, weightPct: number) => Math.floor(held * (weightPct / 100) * 100) / 100;

// Quick amounts you can actually sell; Max covers the whole stock.
export const sellPicks = (max: number, picks = [5, 25, 100]) => picks.filter((q) => q < max);

