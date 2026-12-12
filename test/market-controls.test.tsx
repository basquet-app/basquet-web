import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "@/components/forms/SegmentedControl";

describe("Market controls", () => {
  it("keeps keyboard focus on the selected range, even when wrapping", async () => {
    const user = userEvent.setup();
    const select = vi.fn();
    render(<SegmentedControl className="chart-range" label="Time range" options={["1H", "1D", "1Y"]} defaultValue="1Y" onChange={select} />);
    await user.tab();
    await user.keyboard("{ArrowRight}");
    const first = screen.getByRole("radio", { name: "1H" });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("aria-checked", "true");
    expect(select).toHaveBeenLastCalledWith("1H");
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("radio", { name: "1Y" })).toHaveFocus();
    expect(select).toHaveBeenLastCalledWith("1Y");
  });

  it("moves between order sides without activating the submit button", async () => {
    const user = userEvent.setup();
    const submit = vi.fn();
    render(
      <form onSubmit={submit}>
        <SegmentedControl label="Order type" options={["Buy", { value: "Sell", label: "Sell", tone: "down" }]} />
        <button type="submit">Submit</button>
      </form>
    );
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Sell" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: "Submit" })).toHaveFocus();
    expect(submit).not.toHaveBeenCalled();
  });
});
