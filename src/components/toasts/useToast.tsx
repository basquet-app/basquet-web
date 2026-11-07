"use client";

import { useCallback } from "react";
import { toast as sonner } from "sonner";
import type { ToastKind } from "@/types/ui";
import { Toast } from "./Toast";
import { TOAST_SURFACE } from "./toast-surface";

export type ToastInput = {
  kind: ToastKind;
  title: string;
  description?: string;
};

// The surface sits on Sonner's own toast element so stacked toasts keep their background
export function showToast({ kind, title, description }: ToastInput) {
  sonner.custom((id) => <Toast surface={false} kind={kind} title={title} description={description} onDismiss={() => sonner.dismiss(id)} />, {
    className: TOAST_SURFACE[kind],
  });
}

export function useToast() {
  return useCallback((input: ToastInput) => showToast(input), []);
}
