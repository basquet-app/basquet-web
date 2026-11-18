import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PeopleSuggest } from "@/features/gifts/PeopleSuggest";
import { CurrentUserContext } from "@/hooks/useCurrentUser";

const searchPeople = vi.fn();
vi.mock("@/services/client/search", () => ({ searchPeople: (q: string) => searchPeople(q) }));

const NIA = { name: "Nia Okafor", handle: "niabuilds" };
const ME = { name: "Me", handle: "me" };

async function show(query: string, onPick = vi.fn()) {
  vi.useFakeTimers();
  render(
    <CurrentUserContext.Provider value={ME}>
      <PeopleSuggest query={query} onPick={onPick} />
    </CurrentUserContext.Provider>,
  );
  await act(async () => {
    await vi.advanceTimersByTimeAsync(300);
  });
  return onPick;
}

afterEach(() => {
  vi.useRealTimers();
  searchPeople.mockReset();
});

describe("gift recipient suggestions", () => {
  it("offer matching people, never yourself, and fill in the handle when picked", async () => {
    searchPeople.mockResolvedValue([NIA, ME]);
    const onPick = await show("nia");
    expect(searchPeople).toHaveBeenCalledWith("nia");
    expect(screen.queryByText("Me")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Send to Nia Okafor" }));
    expect(onPick).toHaveBeenCalledWith(NIA);
  });

  it("stay quiet for an email address", async () => {
    await show("nia@hey.com");
    expect(searchPeople).not.toHaveBeenCalled();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("hide once the field holds exactly the person picked", async () => {
    searchPeople.mockResolvedValue([NIA]);
    await show("@niabuilds");
    expect(screen.queryByRole("button", { name: "Send to Nia Okafor" })).toBeNull();
  });
});
