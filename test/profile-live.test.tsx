import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LiveTrades } from "@/features/home/LiveTrades";
import { ProfileTabs } from "@/features/people/ProfileTabs";
import { BASKETS, POSTS } from "./fixtures";
import { renderAs } from "./render";

const openBuy = vi.fn();
vi.mock("@/features/trading/buy-modal-context", () => ({ useBuyModal: () => ({ open: openBuy }) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

describe("Profile tabs", () => {
  it("shows posts first, then the baskets for Created and Holding", async () => {
    const posts = POSTS.filter((p) => p.author.handle === "leowatches");
    renderAs(<ProfileTabs posts={posts} created={[]} held={BASKETS.slice(0, 2)} mine={false} first="Leo" />);
    expect(screen.getAllByRole("article")).toHaveLength(posts.length);

    await userEvent.click(screen.getByRole("radio", { name: "Holding" }));
    expect(screen.getByRole("link", { name: BASKETS[0]!.name })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: BASKETS[1]!.name })).toBeInTheDocument();
  });

  it("keeps post actions and notes without repeating the profile identity", async () => {
    const post = POSTS[1]!;
    renderAs(<ProfileTabs posts={[post]} created={[]} held={[]} mine={false} first="Leo" />);
    expect(screen.queryByText(post.author.name)).toBeNull();
    expect(screen.getByText(post.body)).toBeInTheDocument();
    expect(screen.getByText(post.time)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Post options" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add reaction" }));
    expect(screen.getByRole("menu", { name: "Reactions" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Copy Coffee & Code" }));
    expect(openBuy).toHaveBeenLastCalledWith(post.subject.id, expect.anything());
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
    const trades = POSTS.slice(1, 3);
    renderAs(<LiveTrades trades={trades} />);
    expect(screen.getByRole("heading", { name: "Live" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View feed" })).toHaveAttribute("href", "/feed");
    expect(screen.getByText("5h ago")).toBeInTheDocument();
    const first = trades[0]!;
    await userEvent.click(screen.getByRole("button", { name: `Copy ${first.subject.name}` }));
    expect(openBuy).toHaveBeenCalledWith(first.subject.id, expect.anything());
  });

  it("opens Buy for your own Live rows, including sales, and excludes stocks", async () => {
    const mine = POSTS[0]!;
    const sale = { ...mine, id: "sale", action: "Sold" };
    const stock = { ...mine, id: "stock", subject: { type: "stock" as const, id: "MU", name: "Micron" } };
    renderAs(<LiveTrades trades={[mine, sale, stock]} />);
    const buttons = screen.getAllByRole("button", { name: "Copy Chip Kings" });
    expect(buttons).toHaveLength(2);
    expect(screen.queryByRole("button", { name: "Copy Micron" })).toBeNull();
    await userEvent.click(buttons[1]!);
    expect(openBuy).toHaveBeenLastCalledWith("chip-kings", expect.anything());
  });

  it("renders nothing when there are no trades", () => {
    const { container } = renderAs(<LiveTrades trades={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
