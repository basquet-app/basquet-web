import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FollowButton } from "@/components/social/FollowButton";
import { PostOptions } from "@/components/social/PostOptions";
import { ProfileOptions } from "@/features/people/ProfileOptions";
import { LEO, ME, POSTS } from "./fixtures";
import { renderAs } from "./render";

const { toast, refresh, push, reportPost, reportPerson, setBlocked } = vi.hoisted(() => ({
  toast: vi.fn(),
  refresh: vi.fn(),
  push: vi.fn(),
  reportPost: vi.fn(),
  reportPerson: vi.fn(),
  setBlocked: vi.fn(),
}));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => toast }));
vi.mock("next/navigation", () => ({ usePathname: () => "/", useRouter: () => ({ push, replace: vi.fn(), refresh }) }));
vi.mock("@/services/client/moderation", () => ({ reportPost, reportPerson, setBlocked }));

const leoPost = POSTS.find((p) => p.author.handle === LEO.handle)!;
const myPost = POSTS.find((p) => p.author.handle === ME.handle)!;
const openMenu = (label: string) => userEvent.click(screen.getByRole("button", { name: label }));
const item = (name: string | RegExp) => within(screen.getByRole("menu")).getByRole("menuitem", { name });

beforeEach(() => {
  for (const fn of [toast, refresh, push, reportPost, reportPerson, setBlocked]) fn.mockReset().mockResolvedValue(undefined);
});

describe("Post options", () => {
  it("has no ⋯ on your own post", () => {
    renderAs(<PostOptions post={myPost} />);
    expect(screen.queryByRole("button", { name: "Post options" })).not.toBeInTheDocument();
  });

  it("reports someone else's post and thanks you", async () => {
    renderAs(<PostOptions post={leoPost} />);
    await openMenu("Post options");
    await userEvent.click(item("Report post"));
    expect(reportPost).toHaveBeenCalledWith(leoPost.id);
    await vi.waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ kind: "ok", title: "Thanks for reporting" })));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("asks before blocking, then blocks, unfollows here and reloads the page", async () => {
    renderAs(
      <>
        <FollowButton person={LEO} />
        <PostOptions post={leoPost} />
      </>,
    );
    expect(screen.getByRole("button", { name: "Following" })).toBeInTheDocument();
    await openMenu("Post options");
    await userEvent.click(item("Block @leowatches"));
    expect(setBlocked).not.toHaveBeenCalled();
    expect(screen.getByText("Block @leowatches?")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Block" }));
    expect(setBlocked).toHaveBeenCalledWith(LEO.handle, true);
    await vi.waitFor(() => expect(refresh).toHaveBeenCalled());
    expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Blocked @leowatches" }));
    expect(screen.getByRole("button", { name: "Follow" })).toBeInTheDocument();
  });

  it("Cancel leaves them unblocked", async () => {
    renderAs(<PostOptions post={leoPost} />);
    await openMenu("Post options");
    await userEvent.click(item("Block @leowatches"));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(setBlocked).not.toHaveBeenCalled();
  });

  it("says so when the block fails, and keeps your follow", async () => {
    setBlocked.mockRejectedValue(new Error("Offline"));
    renderAs(<PostOptions post={leoPost} />);
    await openMenu("Post options");
    await userEvent.click(item("Block @leowatches"));
    await userEvent.click(screen.getByRole("button", { name: "Block" }));
    await vi.waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ kind: "err", title: "Couldn’t block", description: "Offline" })));
    expect(refresh).not.toHaveBeenCalled();
  });
});

describe("Profile options", () => {
  it("on your own profile only shares", async () => {
    renderAs(<ProfileOptions person={ME} mine blocked={false} />);
    await openMenu("Share profile");
    expect(within(screen.getByRole("menu")).getAllByRole("menuitem").map((i) => i.textContent)).toEqual(["Share profile", "Share to X"]);
  });

  it("Share to X opens X's composer with the profile link", async () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    renderAs(<ProfileOptions person={LEO} mine={false} blocked={false} />);
    await openMenu("Profile options");
    await userEvent.click(item("Share to X"));
    const url = new URL(open.mock.calls[0]![0] as string);
    expect(url.origin + url.pathname).toBe("https://x.com/intent/post");
    expect(url.searchParams.get("text")).toBe("Leo Park's baskets on Basquet");
    expect(url.searchParams.get("url")).toMatch(/\/people\/leowatches$/);
    open.mockRestore();
  });

  it("reports a profile", async () => {
    renderAs(<ProfileOptions person={LEO} mine={false} blocked={false} />);
    await openMenu("Profile options");
    await userEvent.click(item("Report profile"));
    expect(reportPerson).toHaveBeenCalledWith(LEO.handle);
    await vi.waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ description: "We’ll review this profile." })));
  });

  it("blocking from a profile leaves for the feed", async () => {
    renderAs(<ProfileOptions person={LEO} mine={false} blocked={false} />);
    await openMenu("Profile options");
    await userEvent.click(item("Block @leowatches"));
    await userEvent.click(screen.getByRole("button", { name: "Block" }));
    await vi.waitFor(() => expect(push).toHaveBeenCalledWith("/feed"));
  });

  it("someone you blocked shows Unblock, which unblocks straight away", async () => {
    renderAs(<ProfileOptions person={LEO} mine={false} blocked />);
    await openMenu("Profile options");
    expect(within(screen.getByRole("menu")).queryByRole("menuitem", { name: /^Block/ })).not.toBeInTheDocument();
    await userEvent.click(item("Unblock @leowatches"));
    expect(setBlocked).toHaveBeenCalledWith(LEO.handle, false);
    await vi.waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ title: "Unblocked @leowatches" })));
    expect(refresh).toHaveBeenCalled();
  });
});
