import type { User } from "@privy-io/react-auth";
import { describe, expect, it } from "vitest";
import { signInEmail, signInMethod } from "@/components/session/sign-in-method";
import { savePendingOAuth, takePendingOAuth } from "@/features/auth/oauth-pending";

const as = (u: object) => u as unknown as User;

describe("Apple and Google sign-in", () => {
  it("keeps where to land across the trip to the provider, read once", () => {
    savePendingOAuth({ next: "/portfolio" });
    expect(takePendingOAuth()).toEqual({ next: "/portfolio" });
    expect(takePendingOAuth()).toBeNull();
  });

  it("names how someone signs in, an email code first", () => {
    expect(signInMethod(as({ email: { address: "a@b.co" }, google: { email: "a@gmail.com" } }))).toBe("email");
    expect(signInMethod(as({ google: { email: "a@gmail.com" } }))).toBe("google");
    expect(signInMethod(as({ apple: { email: null } }))).toBe("apple");
    expect(signInMethod(null)).toBe("email");
  });

  it("shows Google's or Apple's address when there is no email code", () => {
    expect(signInEmail(as({ google: { email: "a@gmail.com" } }))).toBe("a@gmail.com");
    expect(signInEmail(as({ apple: { email: "x@privaterelay.appleid.com" } }))).toBe("x@privaterelay.appleid.com");
    expect(signInEmail(as({ apple: {} }))).toBe("");
  });
});
