import type { Metadata } from "next";
import { SignInGate } from "@/features/auth/SignInGate";
import { SignInPitch } from "@/features/auth/SignInPitch";

export const metadata: Metadata = { title: "Sign in" };

// Desktop: the pitch on the left, the card on the right. Phones: the card first, the pitch below.
export default function SignInPage() {
  return (
    <div className="grid w-full max-w-260 items-center gap-12 text-left lg:grid-cols-2 lg:gap-16">
      <div className="flex w-full justify-center lg:order-2 lg:justify-end">
        <SignInGate />
      </div>
      <div className="lg:order-1">
        <SignInPitch />
      </div>
    </div>
  );
}
