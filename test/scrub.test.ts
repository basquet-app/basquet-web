import { describe, expect, it } from "vitest";
import { scrubDeep, scrubText } from "@/lib/scrub";

const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ234";

describe("scrubbing secrets before analytics and error reports", () => {
  it("cuts the code from gift, gifts and claim paths and deep links", () => {
    expect(scrubText(`https://app.basquet.trade/gift/${CODE}?x=1`)).toBe("https://app.basquet.trade/gift/:code?x=1");
    expect(scrubText(`/gifts/${CODE}/claim`)).toBe("/gifts/:code/claim");
    expect(scrubText(`/claim/${CODE}#top`)).toBe("/claim/:code#top");
    expect(scrubText(`basquet://gift/${CODE}`)).toBe("basquet://gift/:code");
    expect(scrubText("/gift/abcdefghijklmnopqrstuvwxyz")).toBe("/gift/:code");
  });

  it("cuts a code URL-encoded in a return link, and a bare code anywhere", () => {
    expect(scrubText(`/sign-in?next=%2Fgift%2F${CODE}&a=b`)).toBe("/sign-in?next=%2Fgift%2F:code&a=b");
    expect(scrubText(`/sign-in?next=%2Fgifts%2F${CODE}%2Fclaim`)).toBe("/sign-in?next=%2Fgifts%2F:code%2Fclaim");
    expect(scrubText(`Gift ${CODE} not found`)).toBe("Gift :code not found");
  });

  it("keeps the sent and received lists and other pages", () => {
    for (const path of ["/gifts/sent", "/gifts/received?x=1", "/gifts", "/baskets/big-tech", "/gift"]) expect(scrubText(path)).toBe(path);
  });

  it("redacts emails and wallet addresses but not transaction hashes", () => {
    expect(scrubText("/u?email=ana.b+1@mail.example.com")).toBe("/u?email=:email");
    expect(scrubText("ana%40mail.com")).toBe(":email");
    expect(scrubText(`to 0x${"a1".repeat(20)}`)).toBe("to :address");
    const hash = `0x${"b2".repeat(32)}`;
    expect(scrubText(hash)).toBe(hash);
  });

  it("walks nested objects and arrays, leaving dates alone", () => {
    const at = new Date();
    expect(scrubDeep({ a: [`/gift/${CODE}`], b: { c: 1, d: null }, at })).toEqual({ a: ["/gift/:code"], b: { c: 1, d: null }, at });
    expect(scrubDeep({ at }).at).toBe(at);
  });
});
