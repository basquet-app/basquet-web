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
export const ADMIN_PERIODS = ["1d", "7d", "30d", "all"] as const;
export type AdminPeriod = (typeof ADMIN_PERIODS)[number];

export type ReportedPost = { postId: string; body: string; author: string | null; authorName: string | null; reporter: string | null; reason: string | null; at: string };
export type ReportedProfile = { handle: string | null; name: string | null; hasPhoto: boolean; reporter: string | null; reason: string | null; times: number; at: string };

export type AdminOverview = {
  generatedAt: string;
  /** The window the "in this period" numbers cover. */
  period: AdminPeriod;
  reports: { posts: ReportedPost[]; profiles: ReportedProfile[] };
  people: Record<"total" | "period" | "week" | "onboarded" | "eligible" | "countryMismatch" | "wallets" | "tradingOn" | "xLinked" | "deleted", number>;
  countries: { country: string; count: number }[];
  social: Record<"posts" | "postsPeriod" | "follows" | "reports" | "profileReports" | "blocks" | "iosDevices" | "androidDevices", number>;
  recent: { signups: { handle: string | null; name: string | null; country: string | null; tradingOn: boolean; at: string; device: string | null }[]; orders: AdminOrder[] };
  orders: {
    byStatus: { status: string; total: number; period: number; week: number; volume: string; volumePeriod: string }[];
    open: { count: number; oldest: string | null };
    failureReasons: { reason: string; count: number }[];
    topBaskets: { basketId: string; buys: number; volume: string }[];
  };
  deposits: { total: number; amount: string; period: number; amountPeriod: string; byCard: number };
  recurring: { byStatus: StatusCount[]; overdue: number; failing: number };
  gifts: StatusCount[];
  chain: StatusCount[];
  setup: { environment: string; executor: string; geoRequired: boolean; onrampMaxUsd: number; configured: Record<string, boolean> };
  jobs: { queue: string; state: string; count: number }[] | null;
  catalog: { stocks: number; baskets: number; priced: number; updatedAt: string | null };
  withdrawals: {
    byStatus: { status: string; total: number; period: number; volume: string; volumePeriod: string }[];
    open: { count: number; oldest: string | null };
    recent: { id: string; handle: string | null; amount: string; to: string; status: string; failureReason: string | null; txHash: string | null; at: string }[];
  };
  posthog: PosthogSummary | null;
  sentry: SentrySummary | null;
};

// One line of an admin timeline or request trace: something that happened to the person, or a request they made.
export type TimelineRow =
  | { type: "event"; at: string; kind: string; subject: string | null; source: string; requestId: string | null; data: Record<string, unknown> | null }
  | { type: "request"; at: string; method: string; route: string; status: number; errorCode: string | null; durationMs: number; client: string; clientVersion: string | null; country: string | null; requestId: string };

export type AdminTimeline = { timeline: TimelineRow[]; next: string | null };
