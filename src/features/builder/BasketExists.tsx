import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/data-display/EmptyState";

export type ExistingBasket = { id: string; name: string };

type BasketExistsProps = { basket: ExistingBasket; onOpen: () => void; onChangeWeights: () => void };

// Same stocks, same weights as a basket that's already live: offer that one, or go back and make yours different.
export function BasketExists({ basket, onOpen, onChangeWeights }: BasketExistsProps) {
  return (
    <div role="alert" className="flex flex-1 flex-col justify-center">
      <EmptyState
        kind="info"
        icon="basket"
        title="This basket already exists"
        description={`${basket.name} has exactly these stocks and weights. Buy that one, or change a weight to make yours different.`}
        actions={
          <>
            <ButtonLink href={`/baskets/${basket.id}`} onClick={onOpen}>
              Open {basket.name}
            </ButtonLink>
            <Button variant="tertiary" onClick={onChangeWeights}>
              Change weights
            </Button>
          </>
        }
      />
    </div>
  );
}
