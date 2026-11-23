import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { toActivity } from "@/api/social-mappers";
import { ActivityBrowser } from "@/features/activity/ActivityBrowser";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";

const now = Date.now();
const ITEMS = [
  toActivity({ id: "order:1", kind: "buy", title: "Bought Chip Kings", detail: "Processing", amount: "5.00", href: null, createdAt: new Date(now).toISOString() }),
  toActivity({ id: "deposit:2", kind: "deposit", title: "Deposited USDC", detail: "USDC", amount: "20.00", href: null, source: "wallet", createdAt: new Date(now - 86_400_000).toISOString() }),
];

describe("activity list", () => {
  it("groups rows by day, links each to its detail, and marks money in", () => {
    render(<ActivityPanel items={ITEMS} showTitle={false} grouped />);
    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yesterday" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Bought Chip Kings/ })).toHaveAttribute("href", "/activity/order%3A1");
    expect(screen.getByText("+$20.00")).toBeInTheDocument();
    expect(screen.getByText(/^Processing · /)).toHaveClass("text-amber");
  });

  it("filters by kind and says when a filter has nothing", async () => {
    render(<ActivityBrowser items={ITEMS} />);
    await userEvent.click(screen.getByRole("button", { name: "Deposits" }));
    expect(screen.queryAllByText("Bought Chip Kings")).toHaveLength(0);
    expect(screen.getAllByText("Deposited USDC").length).toBeGreaterThan(0);
    await userEvent.click(screen.getByRole("button", { name: "Gifts" }));
    expect(screen.getByText("No gifts yet.")).toBeInTheDocument();
  });

  it("keeps Portfolio's short list: the latest few with See all", () => {
    render(<ActivityPanel items={ITEMS} limit={1} />);
    expect(screen.getByRole("link", { name: "See all" })).toHaveAttribute("href", "/activity");
    expect(screen.queryByText("Deposited USDC")).toBeNull();
  });
});
