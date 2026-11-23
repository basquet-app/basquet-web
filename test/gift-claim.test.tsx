import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { claimState } from "@/features/gifts/claim-state";
import type { Gift } from "@/types/gift";
import { BASKETS, ME } from "./fixtures";

const api = vi.fn();
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@privy-io/react-auth", () => ({ useSigners: () => ({ addSigners: vi.fn() }) }));

const GIFT: Gift = { code: "AB12", from: "rohanbuys", amount: 25, basketId: "chip-kings", basketName: "Chip Kings", status: "ready" };

beforeEach(() => api.mockReset());
afterEach(() => vi.unstubAllEnvs());

describe("claimState", () => {
  it("knows dead links, guests, the sender and the named recipient", () => {
    expect(claimState({ ...GIFT, status: "expired" }, "nia")).toBe("gone");
    expect(claimState(GIFT, null)).toBe("guest");
    expect(claimState(GIFT, "rohanbuys")).toBe("yours");
    expect(claimState({ ...GIFT, to: "niabuilds" }, "aya")).toBe("someone-else");
    expect(claimState({ ...GIFT, to: "niabuilds" }, "niabuilds")).toBe("ready");
    expect(claimState(GIFT, "aya")).toBe("ready");
  });
});

// Renders the claim as the gift page does: you, signed in, with trading on or off.
async function claimPage(tradingOn: boolean, signer = "") {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_PRIVY_SIGNER_ID", signer);
  const { CurrentUserProvider } = await import("@/components/session/CurrentUserProvider");
  const { AuthContext, SIGNED_OUT } = await import("@/hooks/useAuth");
  const { ClaimGift } = await import("@/features/gifts/ClaimGift");
  render(
    <AuthContext.Provider value={{ ...SIGNED_OUT, authenticated: true }}>
      <CurrentUserProvider me={ME} session={{ signedIn: true, eligible: true, tradingOn, wallet: "0xabc" }}>
        <ClaimGift gift={GIFT} basket={BASKETS[0]} />
      </CurrentUserProvider>
    </AuthContext.Provider>,
  );
}

describe("claiming a gift", () => {
  it("shows what the gift buys stock by stock before claiming", async () => {
    await claimPage(true);
    expect(screen.getByText("Your $25 buys")).toBeInTheDocument();
    expect(screen.getByText("NVDA")).toBeInTheDocument();
    expect(screen.getByText("$15.00")).toBeInTheDocument();
  });

  it("says it's still settling when the buy hasn't filled yet", async () => {
    api.mockResolvedValue({ order: { id: "o1", basketId: "chip-kings", status: "pending" } });
    await claimPage(true);
    fireEvent.click(screen.getByRole("button", { name: "Claim gift" }));
    expect(await screen.findByText("It’s being added to your portfolio. It shows there in a moment.")).toBeInTheDocument();
    expect(api).toHaveBeenCalledWith("/gifts/AB12/claim", { method: "POST" });
  });

  it("says it's in the portfolio once filled", async () => {
    api.mockResolvedValue({ order: { id: "o1", basketId: "chip-kings", status: "filled" } });
    await claimPage(true);
    fireEvent.click(screen.getByRole("button", { name: "Claim gift" }));
    expect(await screen.findByText("It’s in your portfolio now.")).toBeInTheDocument();
  });

  it("never asks to turn on trading: the gift is bought from the sender's wallet", async () => {
    await claimPage(false, "quorum-1");
    expect(screen.getByRole("button", { name: "Claim gift" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Allow trading" })).toBeNull();
  });
});

describe("a gift that isn't yours to claim", () => {
  it("tells the sender it's waiting, and anyone else who it's for", async () => {
    const { GiftNotYours } = await import("@/features/gifts/GiftNotYours");
    const { unmount } = render(<GiftNotYours gift={GIFT} yours />);
    expect(screen.getByText("This is your gift. It’s waiting for someone to claim it.")).toBeInTheDocument();
    unmount();
    render(<GiftNotYours gift={{ ...GIFT, to: "niabuilds" }} yours={false} />);
    expect(screen.getByText("This gift is for @niabuilds.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Claim gift" })).toBeNull();
  });
});
