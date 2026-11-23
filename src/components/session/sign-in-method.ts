import type { User } from "@privy-io/react-auth";
import type { SignInMethod } from "@/hooks/useAuth";

// How this person signs in: an email code wins when they have one, then Google, then Apple.
export function signInMethod(user: User | null): SignInMethod {
  if (user?.email) return "email";
  if (user?.google) return "google";
  return user?.apple ? "apple" : "email";
}

// Apple may share no address at all, or a private relay one.
export function signInEmail(user: User | null) {
  return user?.email?.address ?? user?.google?.email ?? user?.apple?.email ?? "";
}
