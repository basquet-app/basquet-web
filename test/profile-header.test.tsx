import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SearchResults } from "@/components/navigation/SearchResults";
import { ProfileHeader } from "@/features/people/ProfileHeader";
import { LEO } from "./fixtures";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

const PHOTO = "https://pbs.twimg.com/profile_images/leo.jpg";
const header = (xHandle: string | null) =>
  renderAs(<ProfileHeader person={LEO} xHandle={xHandle} followers={1} following={12} created={2} held={3} mine={false} blocked={false} />);

describe("Profile header", () => {
  it("links their X account to x.com in a new tab", () => {
    header("leo_x");
    const link = screen.getByRole("link", { name: "@leo_x on X" });
    expect(link).toHaveAttribute("href", "https://x.com/leo_x");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("shows no X link when none is connected", () => {
    header(null);
    expect(screen.queryByRole("link", { name: /on X/ })).not.toBeInTheDocument();
  });

  it("counts followers, following, created and holding", () => {
    header(null);
    const stat = (label: string) => screen.getByText(label, { selector: "dt" }).previousElementSibling?.textContent;
    expect(stat("Follower")).toBe("1");
    expect(stat("Following")).toBe("12");
    expect(stat("Created")).toBe("2");
    expect(stat("Holding")).toBe("3");
  });

  it("attributes the leaderboard return to the basket that earned it", () => {
    const rank = { ...LEO, rank: 3, rankChange: 0, basketId: "chip-kings", basketName: "Chip Kings", returnPct: -13.1 };
    renderAs(<ProfileHeader person={LEO} rank={rank} followers={4} following={2} created={1} held={4} mine={false} blocked={false} />);
    expect(screen.getByText("Top basket")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Chip Kings" })).toHaveAttribute("href", "/baskets/chip-kings");
    expect(screen.getByText("Down 13.10%")).toBeInTheDocument();
  });

  it("has the profile's ⋯ menu", () => {
    header(null);
    expect(screen.getByRole("button", { name: "Profile options" })).toBeInTheDocument();
  });
});

describe("Search results", () => {
  it("shows a person's photo instead of initials", () => {
    renderAs(
      <SearchResults
        id="s"
        query="leo"
        hits={[{ id: "person:leowatches", kind: "person", title: LEO.name, caption: "@leowatches", href: "/people/leowatches", items: [], person: { ...LEO, avatar: PHOTO } }]}
        active={0}
        onHover={() => undefined}
        onPick={() => undefined}
      />,
    );
    const img = within(screen.getByRole("img", { name: LEO.name })).getByRole("presentation", { hidden: true }) as HTMLImageElement;
    expect(decodeURIComponent(img.src)).toContain(PHOTO);
  });
});
