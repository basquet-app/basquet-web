import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { trendSamples } from "@/lib/chart";
import { BASKETS } from "./fixtures";

describe("Trending baskets", () => {
  it("links to the basket and identifies a hypothetical return and its start date", () => {
    const basket = { ...BASKETS[0]!, hypothetical: true, since: "2026-10-23" };
    render(<TrendingBaskets baskets={[basket]} />);
    expect(screen.getByRole("link", { name: /Chip Kings\s*2 stocks.*if held since Oct 23/ })).toHaveAttribute("href", "/baskets/chip-kings");
    expect(screen.getByText("since Oct 23")).toBeInTheDocument();
    expect(screen.queryByText(/If held for the period shown/)).toBeNull();
    expect(screen.queryByText("*")).toBeNull();
    expect(screen.getByRole("link", { name: "See all" })).toHaveAttribute("href", "/baskets");
  });

  it("keeps short histories intact and retains both endpoints of long histories", () => {
    expect(trendSamples([])).toEqual([]);
    expect(trendSamples([4, 2, 3])).toEqual([4, 2, 3]);
    const data = Array.from({ length: 34 }, (_, i) => i);
    const samples = trendSamples(data);
    expect(samples.slice(0, 3)).toEqual([0, 1.5, 3.5]);
    expect(samples.at(-1)).toBe(33);
  });

  it("shows the empty state without a return note", () => {
    render(<TrendingBaskets baskets={[]} />);
    expect(screen.getByText("Nothing new right now")).toBeInTheDocument();
    expect(screen.queryByText(/If held/)).toBeNull();
  });
});
