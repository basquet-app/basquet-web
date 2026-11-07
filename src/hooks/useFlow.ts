"use client";

import { useState } from "react";

export function useFlow<Step extends string>(initial: Step) {
  const [step, setStep] = useState<Step>(initial);
  const reset = () => setStep(initial);
  return { step, setStep, reset, is: (s: Step) => step === s };
}
