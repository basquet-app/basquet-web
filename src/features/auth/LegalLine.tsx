import { PRIVACY_URL, TERMS_URL } from "@/constants/env";

const LINK = "rounded-sm text-ink-2 underline underline-offset-2 transition-colors hover:text-ink focus-ring";

export function LegalLine() {
  return (
    <p className="text-center text-caption text-ink-3">
      By continuing you agree to the{" "}
      <a href={TERMS_URL} target="_blank" rel="noreferrer" className={LINK}>Terms</a> and{" "}
      <a href={PRIVACY_URL} target="_blank" rel="noreferrer" className={LINK}>Privacy policy</a>.
    </p>
  );
}
