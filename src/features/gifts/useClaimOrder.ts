"use client";

import { useState } from "react";
import type { OrderDto } from "@/api/types";
import { useLiveRecord } from "@/features/activity/useLiveRecord";
import { isPending } from "@/services/client/orders";

// A gift claim may return before the purchase has a transaction hash.
export function useClaimOrder() {
  const [initial, setOrder] = useState<OrderDto>();
  const path = initial ? `/orders/${encodeURIComponent(initial.id)}` : null;
  const order = useLiveRecord(initial, path, "order", isPending);
  return { order, setOrder };
}
