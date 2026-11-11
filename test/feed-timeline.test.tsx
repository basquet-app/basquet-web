import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FeedTimeline } from "@/features/feed/FeedTimeline";
import { listAllPeople, listPosts } from "@/services/social";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => "/feed", useRouter: () => ({ push: vi.fn() }) }));

async function renderFeed() {
  const [posts, people] = await Promise.all([listPosts(), listAllPeople()]);
  renderAs(<FeedTimeline initialPosts={posts} people={people} />);
}

const authors = () => within(screen.getByRole("region", { name: "Posts" })).getAllByRole("article").map((a) => a.querySelector("a.font-semibold")?.textContent);

describe("Feed", () => {
  it("Following shows you and the people you follow, not strangers", async () => {
    await renderFeed();
    expect(authors()).toContain("Nia Okafor");
    expect(authors()).toContain("Leo Park");
    expect(authors()).not.toContain("Priya Nair");
  });

  it("Everyone adds strangers, with Follow only on their posts", async () => {
    await renderFeed();
    await userEvent.click(screen.getByRole("radio", { name: "Everyone" }));
    expect(authors()).toContain("Priya Nair");
    const follows = screen.getAllByRole("button", { name: "Follow" });
    expect(follows).toHaveLength(1);
    expect(follows[0]!.closest("article")).toHaveTextContent("Priya Nair");
  });

  it("narrows to one person from the faces strip, and back on a second tap", async () => {
    await renderFeed();
    const strip = screen.getByRole("group", { name: "People you follow" });
    await userEvent.click(within(strip).getByRole("button", { name: /Leo/ }));
    expect(new Set(authors())).toEqual(new Set(["Leo Park"]));
    await userEvent.click(within(strip).getByRole("button", { name: /Leo/ }));
    expect(authors()).toContain("Nia Okafor");
  });
});
