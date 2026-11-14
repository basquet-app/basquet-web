import { addFunds, type Funding } from "@/services/client/funding";

// Starts a card or Apple Pay top-up. The tab is opened on the click itself (Safari and popup blockers stop one opened after
// waiting for the backend), then sent to Coinbase with its link back to us cut; if it was blocked, Coinbase opens here.
export async function openTopUp(amount: number): Promise<Funding> {
  const tab = window.open("", "_blank");
  try {
    const funding = await addFunds(amount);
    if (funding.kind !== "onramp") tab?.close();
    else if (tab) {
      tab.opener = null;
      tab.location.href = funding.url;
    } else window.location.assign(funding.url);
    return funding;
  } catch (error) {
    tab?.close();
    throw error;
  }
}
