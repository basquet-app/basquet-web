// Where anyone can look up a Base transaction.
export const addressUrl = (address: string) => `https://basescan.org/address/${address}`;
export const txUrl = (hash: string) => `https://basescan.org/tx/${hash}`;
