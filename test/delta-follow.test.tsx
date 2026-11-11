import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FollowButton } from "@/components/social/FollowButton";
import { Delta } from "@/components/ui/Delta";
import { ME } from "@/data/people";
import { renderAs } from "./render";

const toast = vi.fn();
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => toast }));

const PRIYA = { name: "Priya Nair", handle: "priyanair" };
const LEO = { name: "Leo Park", handle: "leowatches" };

beforeEach(() => toast.mockClear());

describe("Delta", () => {
  it("shows a signed number in the up or down colour, and says it in words for screen readers", () => {
    const { container } = render(<Delta value={38.2} period="1Y" />);
    expect(container).toHaveTextContent("+38.20%");
    expect(container.firstElementChild).toHaveClass("text-up");
    expect(screen.getByText("Up 38.20%, 1Y")).toBeInTheDocument();
  });

  it("marks losses red with a true minus", () => {
    const { container } = render(<Delta value={-4.12} />);
    expect(container).toHaveTextContent("−4.12%");
    expect(container.firstElementChild).toHaveClass("text-down");
  });
});

describe("Follow button", () => {
  it("follows someone new, then shows Following", async () => {
    renderAs(<FollowButton person={PRIYA} />);
    await userEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(screen.getByRole("button", { name: "Following" })).toBeInTheDocument();
    expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "Following Priya", description: "Their trades will show in your Feed." });
  });

  it("unfollows someone you follow", async () => {
    renderAs(<FollowButton person={LEO} />);
    await userEvent.click(screen.getByRole("button", { name: "Following" }));
    expect(screen.getByRole("button", { name: "Follow" })).toBeInTheDocument();
    expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "Unfollowed Leo", description: undefined });
  });

  it("never shows on your own profile", () => {
    renderAs(<FollowButton person={ME} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
