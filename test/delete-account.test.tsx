import { LANDING_URL } from "@/constants/env";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DeleteAccountDialog } from "@/features/settings/DeleteAccountDialog";
import { useDeleteAccount } from "@/features/settings/useDeleteAccount";
import { AuthContext, SIGNED_OUT } from "@/hooks/useAuth";

const deleteAccount = vi.fn();
const logout = vi.fn();
vi.mock("@/services/client/delete-account", () => ({ deleteAccount: () => deleteAccount() }));

function Harness() {
  const deletion = useDeleteAccount();
  return <DeleteAccountDialog open onClose={() => undefined} deletion={deletion} />;
}

const renderDialog = () =>
  render(
    <AuthContext.Provider value={{ ...SIGNED_OUT, logout }}>
      <Harness />
    </AuthContext.Provider>,
  );

const confirmButton = () => screen.getByRole("button", { name: "Delete my account" });

async function typeAndConfirm() {
  await userEvent.type(screen.getByLabelText("Type DELETE to confirm"), "DELETE");
  await userEvent.click(confirmButton());
}

beforeEach(() => {
  deleteAccount.mockReset();
  logout.mockReset().mockResolvedValue(undefined);
});

describe("Delete account", () => {
  it("only enables once you type DELETE", async () => {
    renderDialog();
    expect(confirmButton()).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Type DELETE to confirm"), "delet");
    expect(confirmButton()).toBeDisabled();
    await userEvent.clear(screen.getByLabelText("Type DELETE to confirm"));
    await userEvent.type(screen.getByLabelText("Type DELETE to confirm"), "DELETE");
    expect(confirmButton()).toBeEnabled();
  });

  it("says in plain words what's left when the account isn't empty", async () => {
    deleteAccount.mockResolvedValue({ kind: "not_empty", reasons: ["holdings", "pending_orders", "pending_gifts", "cash"] });
    renderDialog();
    await typeAndConfirm();
    expect(await screen.findByText(/Sell your baskets/)).toBeInTheDocument();
    expect(screen.getByText(/Wait for your order to finish/)).toBeInTheDocument();
    expect(screen.getByText(/Your sent gift is still waiting to be claimed/)).toBeInTheDocument();
    expect(screen.getByText(/Cash withdrawal isn’t available yet/)).toBeInTheDocument();
    expect(logout).not.toHaveBeenCalled();
  });

  it("explains when the backend can't delete accounts yet", async () => {
    deleteAccount.mockResolvedValue({ kind: "unavailable" });
    renderDialog();
    await typeAndConfirm();
    expect(await screen.findByText(/Account deletion isn’t available yet/)).toBeInTheDocument();
  });

  it("signs out and leaves for the landing site once deleted", async () => {
    deleteAccount.mockResolvedValue({ kind: "deleted" });
    renderDialog();
    await typeAndConfirm();
    await vi.waitFor(() => expect(logout).toHaveBeenCalledWith(LANDING_URL));
  });
});
