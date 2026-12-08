import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { POSTS } from "./fixtures";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
const listFollowingFeed = vi.hoisted(() => vi.fn());
vi.mock("@/services/client/posts", () => ({ listFollowingFeed }));
const openBuy = vi.hoisted(() => vi.fn());
vi.mock("@/features/trading/buy-modal-context", () => ({ useBuyModal: () => ({ open: openBuy }) }));

// The server's Following page: only people you follow (Leo), never your own posts.
beforeEach(() => listFollowingFeed.mockReset().mockResolvedValue(POSTS.filter((p) => p.author.handle === "leowatches")));

async function renderFeed() {
  renderAs(<FeedTimeline initialPosts={POSTS} people={POSTS.map((p) => p.author)} />);
}

const authors = () => within(screen.getByRole("region", { name: "Posts" })).getAllByRole("article").map((a) => a.querySelector("a.font-semibold")?.textContent);

describe("Feed", () => {
  it("opens on Everyone; Following shows what the server sends for scope=following", async () => {
    await renderFeed();
    expect(authors()).toContain("Priya Nair");
    expect(listFollowingFeed).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("radio", { name: "Following" }));
    await vi.waitFor(() => expect(new Set(authors())).toEqual(new Set(["Leo Park"])));
    expect(listFollowingFeed).toHaveBeenCalledTimes(1);
  });

  it("asks again each time Following opens", async () => {
    await renderFeed();
    await userEvent.click(screen.getByRole("radio", { name: "Following" }));
    await userEvent.click(screen.getByRole("radio", { name: "Everyone" }));
    await userEvent.click(screen.getByRole("radio", { name: "Following" }));
    await vi.waitFor(() => expect(listFollowingFeed).toHaveBeenCalledTimes(2));
  });

  it("offers Try again when Following can't load", async () => {
    listFollowingFeed.mockRejectedValueOnce(new Error("offline"));
    await renderFeed();
    await userEvent.click(screen.getByRole("radio", { name: "Following" }));
    await userEvent.click(await screen.findByRole("button", { name: "Try again" }));
    await vi.waitFor(() => expect(authors()).toContain("Leo Park"));
  });

  it("Everyone adds strangers, with Follow in their post's ⋯ menu", async () => {
    await renderFeed();
    expect(authors()).toContain("Priya Nair");
    expect(screen.queryByRole("button", { name: "Follow" })).toBeNull();
    const post = screen.getAllByRole("article").find((a) => a.textContent?.includes("Priya Nair"))!;
    await userEvent.click(within(post).getByRole("button", { name: "Post options" }));
    expect(within(post).getByRole("menuitem", { name: /^Follow @/ })).toBeInTheDocument();
  });

  it("narrows to one person from the faces strip, and back on a second tap", async () => {
    await renderFeed();
    const strip = screen.getByRole("group", { name: "People you follow" });
    await userEvent.click(within(strip).getByRole("button", { name: /Leo/ }));
    expect(new Set(authors())).toEqual(new Set(["Leo Park"]));
    await userEvent.click(within(strip).getByRole("button", { name: /Leo/ }));
    expect(authors()).toContain("Nia Okafor");
  });

  it("copies someone else's basket in one tap, but not your own", async () => {
    await renderFeed();
    expect(screen.queryByRole("button", { name: "Copy Chip Kings" })).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Copy Big Tech Seven" }));
    expect(openBuy).toHaveBeenCalledWith("big-tech-seven", { basket: undefined, amount: undefined });
  });
});
