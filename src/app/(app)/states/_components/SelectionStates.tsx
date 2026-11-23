"use client";

import { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { Switch } from "@/components/ui/Switch";
import { Reactions } from "@/components/social/Reactions";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { TextField } from "@/components/forms/TextField";
import { StateCell } from "./StateCell";
import { StateSection } from "./StateSection";

export function SelectionStates() {
  const [on, setOn] = useState(true);
  const [chip, setChip] = useState(25);
  return (
    <StateSection title="Selection and inputs" hint="Arrow keys move between range pills">
      <div className="grid gap-6 md:grid-cols-2">
        <StateCell label="Range pills">
          <SegmentedControl label="Range" options={["1M", "6M", "1Y", "ALL"]} defaultValue="1Y" />
        </StateCell>
        <StateCell label="Amount chips">
          <div className="flex flex-wrap gap-2">
            {[5, 25, 100].map((v) => <Chip key={v} pressed={v === chip} onClick={() => setChip(v)}>${v}</Chip>)}
            <Chip disabled>$500</Chip>
          </div>
        </StateCell>
        <StateCell label="Reactions">
          <Reactions postId="mine-demo" initial={[{ emoji: "🔥", label: "Fire", count: 24, mine: true }, { emoji: "🧠", label: "Big brain", count: 9 }]} />
        </StateCell>
        <StateCell label="Switch">
          <div className="flex gap-3">
            <Switch label="Public basket" checked={on} onChange={setOn} />
            <Switch label="Disabled" checked={false} onChange={() => undefined} disabled />
          </div>
        </StateCell>
        <TextField label="Default" placeholder="Email or X username" />
        <TextField label="Error" defaultValue="@leo" error="No Basquet or X account with that name." />
        <TextField label="With hint" defaultValue="@leowatches" hint="New to Basquet? The gift invites them." />
        <TextField label="Disabled" defaultValue="@niabuilds" disabled />
      </div>
    </StateSection>
  );
}
