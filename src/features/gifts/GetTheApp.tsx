import { ButtonLink } from "@/components/ui/ButtonLink";
import { APP_STORE_URL } from "@/constants/env";

// On a gift link without the app: the app is where gifts are claimed, so offer it first. iOS opens gift links in the app by itself
// once it's installed; in-app browsers (X, Instagram) don't, so "Open in the app" does it by the app's own link.
export function GetTheApp({ code }: { code: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-glass-line bg-glass p-4">
      <div className="flex flex-col gap-1">
        <p className="text-control font-semibold">Claim it in the Basquet app</p>
        <p className="text-small text-ink-2">Get the iPhone app, then tap this gift link again. It opens straight to your gift.</p>
      </div>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:[&>*]:flex-1">
        <ButtonLink href={APP_STORE_URL} target="_blank" rel="noreferrer" size="lg">
          Get the app
        </ButtonLink>
        <ButtonLink href={`basquet://claim/${code}`} size="lg" variant="tertiary">
          Open in the app
        </ButtonLink>
      </div>
    </div>
  );
}
