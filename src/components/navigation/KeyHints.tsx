const HINTS = [
  { keys: "↑↓", label: "move" },
  { keys: "↵", label: "open" },
  { keys: "esc", label: "close" },
];

// Small key caps explaining the search shortcuts.
export function KeyHints() {
  return (
    <p className="flex items-center gap-4 text-caption text-ink-3">
      {HINTS.map((h) => (
        <span key={h.label} className="flex items-center gap-1.5">
          <kbd className="rounded-sm bg-glass-2 px-1.5 py-0.5 font-sans text-ink-2 shadow-hairline">{h.keys}</kbd>
          {h.label}
        </span>
      ))}
    </p>
  );
}
