import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BASKETS } from "@/data/baskets";
import { LiveTrades } from "@/features/home/LiveTrades";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { listLiveTrades, listPostsBy } from "@/services/social";
import { renderAs } from "./render";

const openBuy = vi.fn();
vi.mock("@/features/trading/buy-modal-context", () => ({ useBuyModal: () => ({ open: openBuy }) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

describe("Profile tabs", () => {
  it("shows posts first, then the baskets for Created and Holding", async () => {
    const posts = await listPostsBy("leowatches");
    renderAs(<ProfileTabs posts={posts} created={[]} held={BASKETS.slice(0, 2)} mine={false} first="Leo" />);
    expect(screen.getAllByRole("article")).toHaveLength(posts.length);

    await userEvent.click(screen.getByRole("radio", { name: "Holding" }));
    expect(screen.getByRole("link", { name: BASKETS[0]!.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: BASKETS[1]!.name })).toBeInTheDocument();
  });

  it("explains an empty tab on someone else's profile without a call to action", async () => {
    renderAs(<ProfileTabs posts={[]} created={[]} held={[]} mine={false} first="Leo" />);
    await userEvent.click(screen.getByRole("radio", { name: "Created" }));
    expect(screen.getByRole("heading", { name: "No baskets yet" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Build/ })).not.toBeInTheDocument();
  });

  it("points you to the next step on your own empty profile", () => {
    renderAs(<ProfileTabs posts={[]} created={[]} held={[]} mine first="Nia" />);
    expect(screen.getByRole("heading", { name: "Share your first trade" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Find a basket" })).toHaveAttribute("href", "/baskets");
  });
});

describe("Live trades", () => {
  it("lists recent trades and Copy opens Buy for that basket", async () => {
    const trades = await listLiveTrades("niabuilds");
    renderAs(<LiveTrades trades={trades} />);
    expect(screen.getByRole("heading", { name: "Live" })).toBeInTheDocument();
    const first = trades[0]!;
    await userEvent.click(screen.getByRole("button", { name: `Copy ${first.subject.name}` }));
    expect(openBuy).toHaveBeenCalledWith(first.subject.id);
  });

  it("renders nothing when there are no trades", () => {
    const { container } = renderAs(<LiveTrades trades={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
