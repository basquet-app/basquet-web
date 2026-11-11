import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";

const ITEMS = [
  { label: "NVDA", weight: 24 },
  { label: "MSFT", weight: 14 },
  { label: "Other", weight: 62, color: "other" as const },
];

const row = (name: RegExp) => screen.getByRole("button", { name });

describe("By stock panel", () => {
  it("shows the stock count in the middle and an 'N more' row for the rest", () => {
    render(<ExposurePanel items={ITEMS} stockCount={13} />);
    expect(screen.getByText("13")).toBeInTheDocument();
    expect(row(/11 more/)).toHaveTextContent("62%");
  });

  it("focuses a stock when you pick its row, and clears on a second pick", async () => {
    const { container } = render(<ExposurePanel items={ITEMS} stockCount={13} />);
    const centre = () => container.querySelector(".donut-label") as HTMLElement;

    await userEvent.click(row(/NVDA/));
    expect(row(/NVDA/)).toHaveAttribute("aria-pressed", "true");
    expect(within(centre()).getByText("24%")).toBeInTheDocument();
    expect(row(/MSFT/)).toHaveClass("opacity-40");
    expect(container.querySelectorAll("circle.opacity-25")).toHaveLength(2);

    await userEvent.click(row(/NVDA/));
    expect(row(/NVDA/)).toHaveAttribute("aria-pressed", "false");
    expect(within(centre()).getByText("stocks")).toBeInTheDocument();
  });
});
