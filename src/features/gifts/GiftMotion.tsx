// The same parcel closes on send and opens only once the claim is confirmed.
export function GiftMotion({ opened = false }: { opened?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 128 120" width="90" height="84" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" className="mx-auto text-lime" data-opened={opened}>
      {opened && <g className="gift-stars"><path d="M23 29v10m-5-5h10M100 19v12m-6-6h12" /><circle cx="65" cy="34" r="8" fill="currentColor" /></g>}
      <rect x="27" y="59" width="74" height="48" rx="7" fill="currentColor" />
      <path className="stroke-canvas" strokeWidth="10" d="M64 59v48" />
      <g className={opened ? "parcel-open" : "parcel-close"}>
        <path d="M64 44C14 43 47 -4 64 44C114 43 81 -4 64 44Z" />
        <rect x="21" y="44" width="86" height="17" rx="4" className="fill-ink stroke-canvas" />
        <path className="stroke-canvas" strokeWidth="10" d="M64 45v14" />
      </g>
    </svg>
  );
}
