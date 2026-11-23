import Form from "next/form";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";

// Look someone up by handle; the handle goes in the address, so the page renders on the server and can be shared.
export function TimelineSearch({ handle }: { handle?: string }) {
  return (
    <Form action="/admin/timeline" className="flex max-w-xl items-end gap-3">
      <TextField
        name="handle"
        label="Username"
        placeholder="handle"
        prefix="@"
        defaultValue={handle}
        required
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className="flex-1"
      />
      <Button type="submit" variant="primary" icon="search">
        Search
      </Button>
    </Form>
  );
}
