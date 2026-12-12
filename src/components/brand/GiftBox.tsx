import { useId } from "react";

// A folded paper parcel with a separate lid so the bow lifts on focus.
export function GiftBox() {
  const id = useId();
  return (
    <svg aria-hidden viewBox="0 0 112 104" width="94" height="88" className="gift-parcel">
      <defs>
        <linearGradient id={id} x2="0.8" y2="1">
          <stop stopColor="#f5ffbd" /><stop offset=".52" stopColor="#d4f36b" /><stop offset="1" stopColor="#9fbf39" />
        </linearGradient>
        <linearGradient id={id + "fold"} x1="1" x2="0" y2="1">
          <stop stopColor="#b7d64e" /><stop offset="1" stopColor="#5c711d" />
        </linearGradient>
      </defs>
      <g fill="#e1fc83">
        <path d="M8 30q7 0 7-9 0 9 7 9-7 0-7 9 0-9-7-9M86 17q5 0 5-7 0 7 5 7-5 0-5 7 0-7-5-7" />
        <circle cx="100" cy="62" r="1.8" /><circle cx="28" cy="12" r="1.4" />
      </g>
      <g transform="rotate(10 56 55)">
        <path d="M21 45 57 55 92 44V77Q92 80 89 81L57 93 24 81Q21 80 21 77Z" fill={`url(#${id})`} />
        <path d="M57 55 92 44V77Q92 80 89 81L57 93Z" fill={`url(#${id}fold)`} />
        <path d="M36 52 45 55V89L36 85ZM71 54 80 51V85L71 88Z" fill="#212613" />
        <path d="M21 47 57 57 92 44V53L57 66 21 55Z" opacity=".25" />
        <g className="parcel-lid">
          <path d="M17 38 54 26 96 37 57 51Z" fill="#efffa8" />
          <path d="M17 38 57 51V62L17 49Z" fill="#cfef61" />
          <path d="M57 51 96 37V48L57 62Z" fill="#9dbe37" />
          <path d="M34 44 71 30 81 33 44 47V58L34 55ZM33 33 43 30 81 42V53L71 57V46Z" fill="#202511" />
          <path d="M56 37C18 34 30 4 47 20Q54 26 56 37C59 9 80 9 78 23Q77 33 56 37Z" stroke="#282e17" strokeWidth="7" fill="none" />
          <path d="M34 20Q42 11 52 27M61 22Q71 9 78 18" fill="none" stroke="#636d49" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}
