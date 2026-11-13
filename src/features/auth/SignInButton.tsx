"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { useSignInPrompt } from "./sign-in-modal-context";

type SignInButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  /** Where to land after signing in; the current page when omitted. */
  next?: string;
};

// A button that opens the sign-in modal, for server-rendered places like the sidebar and the top bar.
export function SignInButton({ next, children = "Sign in", ...rest }: SignInButtonProps) {
  const signIn = useSignInPrompt();
  return (
    <Button {...rest} onClick={() => signIn(next)}>
      {children}
    </Button>
  );
}
