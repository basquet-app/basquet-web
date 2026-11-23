// What a list of gifts adds up to, and how many there are, for the Sent and Received summary.
export function giftTotals(gifts: { amount: number }[]) {
  const count = gifts.length;
  return { total: gifts.reduce((sum, g) => sum + g.amount, 0), count: count === 1 ? "1 gift" : `${count} gifts` };
}
