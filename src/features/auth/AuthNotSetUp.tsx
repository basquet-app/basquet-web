import { EmptyState } from "@/components/data-display/EmptyState";
import { ButtonLink } from "@/components/ui/ButtonLink";

// Development aid: shown when .env has no Privy app ID, so sign-in explains itself instead of failing.
export function AuthNotSetUp() {
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="lock"
      kicker="Setup needed"
      title="Sign-in isn’t set up"
      description="Add NEXT_PUBLIC_PRIVY_APP_ID to .env.local (see .env.example), then restart the app. You can still browse baskets in the meantime."
      actions={<ButtonLink href="/baskets" size="lg">Browse baskets</ButtonLink>}
    />
  );
}
