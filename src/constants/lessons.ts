import type { IconName } from "./icons";

export type Lesson = { id: string; icon: IconName; title: string; body: string[] };

// Short, plain lessons for the Learn page. Facts only: no advice, no promises about returns.
export const LESSONS: Lesson[] = [
  {
    id: "baskets",
    icon: "basket",
    title: "What a basket is",
    body: [
      "A basket is a group of stocks bought together, each with a set weight. Put in $25 and it’s split across every stock by those weights, so one tap buys a whole theme.",
      "Curated baskets are made by Basquet; community baskets by people like you. Build your own, or copy one and make it yours.",
    ],
  },
  {
    id: "tokens",
    icon: "globe",
    title: "Tokenized stocks on Base",
    body: [
      "Each stock is a token on Base, a network built by Coinbase, that tracks the price of the real share. Your tokens sit in a wallet made for you when you sign in.",
      "These tokens are only offered to eligible people outside the US, so we ask where you live before your first buy.",
    ],
  },
  {
    id: "buying",
    icon: "swap",
    title: "How buying works",
    body: [
      "You pay in USDC, a digital dollar. Basquet swaps it for each stock’s token on Base in one go, at the market price.",
      "Most orders settle in seconds. You’ll see the basket in Portfolio, and a notification, when it’s done.",
    ],
  },
  {
    id: "fees",
    icon: "zap",
    title: "Fees and gas-free",
    body: [
      "Basquet covers the network (gas) fees on buys, sells, gifts and rebalances, so the amount you pick is the amount that’s invested.",
      "Swaps trade at market prices, which can move a little while an order settles.",
    ],
  },
  {
    id: "risks",
    icon: "alert",
    title: "Risks",
    body: [
      "Stocks go up and down, and baskets can lose value. Past returns don’t predict future ones, and a basket built around one industry tends to swing more.",
      "Only put in money you can leave invested. Basquet and Ask explain how things work; they don’t give financial advice.",
    ],
  },
  {
    id: "recurring",
    icon: "repeat",
    title: "Recurring buys",
    body: [
      "Choose a weekly or monthly amount and Basquet buys the basket on schedule from your balance. Pause or resume any time from Portfolio.",
      "Buying a little regularly spreads the price you pay over time, instead of all at once.",
    ],
  },
  {
    id: "gifts",
    icon: "gift",
    title: "Gifting",
    body: [
      "Send any basket to a friend from $5, to their @handle or as a link. They claim it in one tap, and it’s bought for them.",
      "If a gift isn’t claimed in 30 days, the money comes back to you.",
    ],
  },
];
