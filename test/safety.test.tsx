import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SafetyMenu } from "@/components/social/SafetyMenu";
import { LEO, ME } from "./fixtures";
import { renderAs } from "./render";

const reportPost = vi.fn();
const blockPerson = vi.fn();
vi.mock("@/services/client/posts", () => ({ reportPost: (...a: unknown[]) => reportPost(...a), blockPerson: (...a: unknown[]) => blockPerson(...a) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

beforeEach(() => {
  reportPost.mockReset().mockResolvedValue(undefined);
  blockPerson.mockReset().mockResolvedValue(undefined);
});

describe("Report and block", () => {
  it("reports a post from its quiet menu", async () => {
    renderAs(<SafetyMenu handle={LEO.handle} postId="p2" />);
    await userEvent.click(screen.getByRole("button", { name: "Post options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Report post" }));
    expect(reportPost).toHaveBeenCalledWith("p2");
  });

  it("blocks a person from their profile", async () => {
    renderAs(<SafetyMenu handle={LEO.handle} />);
    await userEvent.click(screen.getByRole("button", { name: "Profile options" }));
    expect(screen.queryByRole("menuitem", { name: "Report post" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("menuitem", { name: "Block @leowatches" }));
    expect(blockPerson).toHaveBeenCalledWith("leowatches");
  });

  it("isn't shown on your own posts", () => {
    renderAs(<SafetyMenu handle={ME.handle} postId="p1" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
