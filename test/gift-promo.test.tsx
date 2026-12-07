import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GiftPromo } from "@/components/navigation/GiftPromo";

const path = vi.hoisted(() => ({ current: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => path.current }));

describe("GiftPromo", () => {
  it("leads to the Gifts page", () => {
    render(<GiftPromo />);
    expect(screen.getByRole("link", { name: "Send a gift" })).toHaveAttribute("href", "/gifts");
  });

  it("hides on the Gifts page", () => {
    path.current = "/gifts";
    const { container } = render(<GiftPromo />);
    expect(container).toBeEmptyDOMElement();
  });
});
