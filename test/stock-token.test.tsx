import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StockToken } from "@/features/stocks/StockToken";
import { renderAs } from "./render";

vi.mock("@/components/toasts/useToast", () => ({ useToast: () => vi.fn() }));

const TOKEN = "0xb20000000000000000000016e38FD364d271Ba28";

describe("StockToken", () => {
  it("shows the token address shortened, copyable, and linked to Basescan", () => {
    renderAs(<StockToken ticker="ANT" token={TOKEN} />);
    expect(screen.getByRole("button", { name: "Copy Token address" })).toHaveTextContent("0xb200…Ba28");
    expect(screen.getByRole("link", { name: "Basescan" })).toHaveAttribute("href", `https://basescan.org/address/${TOKEN}`);
  });

  it("shows only the ticker when there's no token", () => {
    renderAs(<StockToken ticker="ANT" />);
    expect(screen.getByText("ANT")).toBeInTheDocument();
    expect(screen.queryByRole("link")).toBeNull();
  });
});
