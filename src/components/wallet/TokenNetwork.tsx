const TOKEN_AND_NETWORK = [
  ["Token", "USDC"],
  ["Network", "Base"],
];

// What to pick in the sending wallet or exchange, side by side above the address.
export function TokenNetwork() {
  return (
    <dl className="grid w-full grid-cols-2 gap-2 text-left">
      {TOKEN_AND_NETWORK.map(([label, value]) => (
        <div key={label} className="flex flex-col gap-0.5 rounded-md bg-glass-2 px-4 py-3 shadow-hairline">
          <dt className="text-small text-ink-2">{label}</dt>
          <dd className="text-lead font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
