type MatchTextProps = {
  text: string;
  query: string;
};

// Shows text with the first match of the query in bold, so it's clear why a result is there.
export function MatchText({ text, query }: MatchTextProps) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="font-bold text-ink">{text.slice(at, at + query.length)}</span>
      {text.slice(at + query.length)}
    </>
  );
}
