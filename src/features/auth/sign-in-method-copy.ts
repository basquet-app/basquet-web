import type { SignInMethod } from "@/hooks/useAuth";

// How Settings describes the way you sign in.
export const SIGN_IN_DETAIL: Record<SignInMethod, string> = {
  email: "Signed in with an email code",
  google: "Signed in with Google",
  apple: "Signed in with Apple",
};

export const EMAIL_HINT: Record<SignInMethod, string> = {
  email: "We send sign-in codes here.",
  google: "From your Google account.",
  apple: "From your Apple ID. It may be a private relay address.",
};
