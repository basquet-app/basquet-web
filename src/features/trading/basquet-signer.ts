// Basquet's key as the wallet signer to add, always with its trading policy. A build missing either id would add a key that
// can do anything from the wallet (or nothing at all), so it refuses instead.
export function basquetSigner(signerId: string, policyId: string) {
  if (!signerId || !policyId) throw new Error("trading_policy_missing");
  return { signerId, policyIds: [policyId] };
}
