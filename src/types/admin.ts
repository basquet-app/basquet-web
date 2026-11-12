export type StatusCount = { status: string; count: number };

export type AdminOrder = { id: string; kind: string; status: string; basketId: string; amount: string; reason: string | null; txHash: string | null; handle: string | null; at: string };

export type PosthogSummary =
  | { error: string }
  | {
      url: string;
      eventsDay: number;
      eventsWeek: number;
      peopleDay: number;
      peopleWeek: number;
      daily: { day: string; people: number; events: number }[];
      events: { event: string; day: number; week: number }[];
      pages: { path: string; views: number }[];
    };

export type SentryIssue = { id: string; project: string; title: string; where: string; level: string; events: number; people: number; lastSeen: string; url: string };
export type SentrySummary = { url: string; issues: SentryIssue[]; eventsDay: number; errors: string[] };

/** Everything the backend's /admin/overview returns: the operator's view of the whole app. */
export type AdminOverview = {
  generatedAt: string;
  people: Record<"total" | "day" | "week" | "onboarded" | "eligible" | "wallets" | "tradingOn" | "xLinked" | "deleted", number>;
  countries: { country: string; count: number }[];
  social: Record<"posts" | "postsDay" | "follows" | "reports" | "profileReports" | "blocks" | "iosDevices" | "androidDevices", number>;
  recent: { signups: { handle: string | null; name: string | null; country: string | null; tradingOn: boolean; at: string }[]; orders: AdminOrder[] };
  orders: {
    byStatus: { status: string; total: number; day: number; week: number; volume: string; volumeDay: string }[];
    open: { count: number; oldest: string | null };
    failureReasons: { reason: string; count: number }[];
    topBaskets: { basketId: string; buys: number; volume: string }[];
  };
  deposits: { total: number; amount: string; day: number; amountDay: string; byCard: number };
  recurring: { byStatus: StatusCount[]; overdue: number; failing: number };
  gifts: StatusCount[];
  chain: StatusCount[];
  setup: { environment: string; executor: string; geoRequired: boolean; onrampMaxUsd: number; configured: Record<string, boolean> };
  jobs: { queue: string; state: string; count: number }[] | null;
  catalog: { stocks: number; baskets: number; priced: number; updatedAt: string | null };
  posthog: PosthogSummary | null;
  sentry: SentrySummary | null;
};
