import type { Metadata } from "next";
import { SignInGate } from "@/features/auth/SignInGate";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage() {
  return <SignInGate />;
}
