import { ADMIN_PERIODS, type AdminPeriod } from "@/types/admin";

export const PERIOD_TABS: Record<AdminPeriod, string> = { "1d": "24 hours", "7d": "7 days", "30d": "30 days", all: "All time" };
// How a count for the period reads in a sentence: "12 today", "12 in 7 days".
const PHRASE: Record<AdminPeriod, string> = { "1d": "today", "7d": "in 7 days", "30d": "in 30 days", all: "in all" };

export const inPeriod = (period: AdminPeriod) => PHRASE[period];
export const toPeriod = (value: string | string[] | undefined): AdminPeriod => ADMIN_PERIODS.find((p) => p === value) ?? "1d";
