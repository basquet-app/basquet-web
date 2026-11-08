// Small flat art for an empty basket feed: a glass note with text lines and a lime reply with an up arrow.
export function FeedEmptyArt() {
  return (
    <svg aria-hidden viewBox="0 0 120 80" className="h-20 w-30">
      <path d="M14 10h60a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12H28l-10 8 1.5-9A12 12 0 0 1 2 36V22a12 12 0 0 1 12-12z" strokeWidth="1" className="fill-glass-2 stroke-glass-line" />
      <rect x="14" y="22" width="48" height="5" rx="2.5" className="fill-ink-3" />
      <rect x="14" y="32" width="32" height="5" rx="2.5" className="fill-ink-3 opacity-60" />
      <path d="M70 38h36a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-4l1 8-9-8H70a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" className="fill-lime" />
      <path d="M80 57l7-7 5 4 8-8m0 0h-6m6 0v6" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-on-lime" />
    </svg>
  );
}
