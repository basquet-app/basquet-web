import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { SessionContext } from "@/hooks/useSignedIn";

const WALLET = "0x000000000000000000000000000000000000aaaa";
const addFunds = vi.fn(() => Promise.resolve({ method: "fiat" }));
const api = vi.fn<(...args: unknown[]) => Promise<unknown>>(() => Promise.resolve({ balance: "0" }));

vi.mock("@/constants/env", async (real) => ({ ...(await real<object>()), PRIVY_APP_ID: "app" }));
vi.mock("@privy-io/react-auth", () => ({ useAddFunds: () => ({ addFunds }) }));
vi.mock("@/api/browser", () => ({ api: (...args: unknown[]) => api(...args) }));
vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));
vi.mock("@/features/auth/sign-in-modal-context", () => ({ useSignInPrompt: () => vi.fn() }));

describe("Deposit", () => {
  it("offers Privy's card funding and the USDC address, and never asks the backend for a Coinbase session", async () => {
    render(
      <SessionContext.Provider value={{ signedIn: true, eligible: true, wallet: WALLET }}>
        <DepositFlow>{(open) => <button onClick={open}>Deposit</button>}</DepositFlow>
      </SessionContext.Provider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Deposit" }));
    expect(screen.getByText("Watching for your USDC")).toBeInTheDocument();
    expect(screen.getByText("Only USDC on Base. Other tokens or networks can be lost.")).toBeInTheDocument();
    expect(screen.getByText("No USDC yet?")).toBeInTheDocument();
    fireEvent.click(await screen.findByText("Buy with card or Apple Pay"));
    expect(addFunds).toHaveBeenCalledWith({ destination: { address: WALLET, chain: "eip155:8453", asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" }, fiat: { defaultAmount: "20" } });
    expect(api.mock.calls.some(([path]) => String(path).startsWith("/onramp"))).toBe(false);
  });
});
