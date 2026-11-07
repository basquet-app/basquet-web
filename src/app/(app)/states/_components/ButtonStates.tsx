import { Button } from "@/components/ui/Button";
import type { ButtonVariant } from "@/components/ui/button-styles";
import { StateCell } from "./StateCell";
import { StateSection } from "./StateSection";

const VARIANTS: { variant: ButtonVariant; label: string }[] = [
  { variant: "primary", label: "Buy" },
  { variant: "secondary", label: "Sell" },
  { variant: "tertiary", label: "Copy" },
  { variant: "ghost", label: "Learn more" },
  { variant: "danger", label: "Sell all" },
];

export function ButtonStates() {
  return (
    <StateSection title="Buttons" hint="Hover, press and Tab through them">
      <div className="flex flex-col gap-5">
        {VARIANTS.map(({ variant, label }) => (
          <div key={variant} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StateCell label={`${variant} · live`}>
              <Button variant={variant}>{label}</Button>
            </StateCell>
            <StateCell label="With icon">
              <Button variant={variant} icon="plus">{label}</Button>
            </StateCell>
            <StateCell label="Disabled">
              <Button variant={variant} disabled>{label}</Button>
            </StateCell>
            <StateCell label="Loading">
              <Button variant={variant} loading>{label}</Button>
            </StateCell>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StateCell label="Icon · live">
            <Button variant="tertiary" icon="share" aria-label="Share" />
          </StateCell>
          <StateCell label="Small">
            <Button size="sm" icon="gift">Gift</Button>
          </StateCell>
          <StateCell label="Large">
            <Button size="lg">Buy for $25</Button>
          </StateCell>
          <StateCell label="Icon · disabled">
            <Button variant="tertiary" icon="share" aria-label="Share" disabled />
          </StateCell>
        </div>
      </div>
    </StateSection>
  );
}
