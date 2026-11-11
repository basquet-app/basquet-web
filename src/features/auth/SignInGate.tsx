"use client";

import { useAuth } from "@/hooks/useAuth";
import { AuthNotSetUp } from "./AuthNotSetUp";
import { SignInCard } from "./SignInCard";

export function SignInGate() {
  return useAuth().configured ? <SignInCard /> : <AuthNotSetUp />;
}
