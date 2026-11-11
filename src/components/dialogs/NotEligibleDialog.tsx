"use client";

import { Button } from "@/components/ui/Button";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { StatusDialog } from "./StatusDialog";

// Shown instead of Buy or Gift for someone the backend says can't trade (the US rule).
export function NotEligibleDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <StatusDialog open={open} onClose={onClose} kind="warn" icon="globe" {...NOT_ELIGIBLE} actions={<Button size="lg" onClick={onClose}>OK</Button>} />;
}
