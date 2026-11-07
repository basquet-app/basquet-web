import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";
import { ASK_SUGGESTIONS } from "./ask-replies";

type AskSuggestionsProps = {
  onPick: (question: string) => void;
  disabled?: boolean;
  wrap?: boolean;
};

export function AskSuggestions({ onPick, disabled, wrap }: AskSuggestionsProps) {
  return (
    <div className={cn("flex gap-2", wrap ? "flex-wrap justify-center" : "-mx-4 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0")}>
      {ASK_SUGGESTIONS.map((s) => (
        <Chip key={s} onClick={() => onPick(s)} disabled={disabled} className="flex-none px-3.5 text-small font-medium">
          {s}
        </Chip>
      ))}
    </div>
  );
}
