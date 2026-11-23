// What an Activity id points at: "order:<uuid>", "withdrawal:<uuid>", "deposit:<ledger id>" or "fee:<order uuid>" (a maker's earning).
export function parseActivityId(raw: string) {
  let id = raw;
  try {
    id = decodeURIComponent(raw);
  } catch {
    // A malformed escape is just an id that won't be found.
  }
  const [type = "", ...rest] = id.split(":");
  return { id, type, ref: rest.join(":") };
}
