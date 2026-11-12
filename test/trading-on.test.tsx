import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ usePathname: () => "/baskets/moonshots", useRouter: () => ({ refresh: vi.fn() }) }));
vi.mock("@privy-io/react-auth", () => ({ useSigners: () => ({ addSigners: vi.fn() }) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

afterEach(() => vi.unstubAllEnvs());

async function gate(signer: string, session: object) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_PRIVY_SIGNER_ID", signer);
  const { SessionContext } = await import("@/hooks/useSignedIn");
  const { TradeGate } = await import("@/features/trading/TradeGate");
  render(
    <SessionContext.Provider value={{ signedIn: true, eligible: true, wallet: "0xabc", ...session }}>
      <TradeGate>
        <button>Buy for $25</button>
      </TradeGate>
    </SessionContext.Provider>,
  );
}

describe("turn on trading", () => {
  it("asks for the one-time approval before the first real trade", async () => {
    await gate("quorum-1", { tradingOn: false });
    expect(screen.getByRole("button", { name: "Turn on trading" })).toBeInTheDocument();
    expect(screen.queryByText("Buy for $25")).toBeNull();
  });

  it("shows the buy button once trading is on, and never asks while trades are simulated", async () => {
    await gate("quorum-1", { tradingOn: true });
    expect(screen.getByText("Buy for $25")).toBeInTheDocument();
    await gate("", { tradingOn: false });
    expect(screen.getAllByText("Buy for $25")).toHaveLength(2);
  });
});
