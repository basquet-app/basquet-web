export type Person = {
  name: string;
  handle: string;
  avatar?: string;
};

// The signed-in person, with what only they see.
export type Me = Person & {
  walletAddress: string | null;
  cash: number;
  /** Unknown (undefined) until the backend reports it; false blocks buying and gifting. */
  eligible?: boolean;
  xHandle: string | null;
  alerts: boolean;
};
