export type Person = {
  name: string;
  handle: string;
  avatar?: string;
};

// The signed-in person, with what only they see.
export type Me = Person & {
  walletAddress: string | null;
  /** They've approved Basquet's key on their wallet, so the backend can place their trades. */
  tradingOn: boolean;
  cash: number;
  /** Unknown (undefined) until the backend reports it; false blocks buying and gifting. */
  eligible?: boolean;
  xHandle: string | null;
  alerts: boolean;
  /** Which kinds of notice reach their phone, by the backend's name for each (gifts, recurring, social, drift). */
  notifications: Record<string, boolean>;
};
