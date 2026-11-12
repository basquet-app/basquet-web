// A chart's points for each range, with the real date of each point alongside.
export type Series = { values: Record<string, number[]>; days: Record<string, string[]> };
