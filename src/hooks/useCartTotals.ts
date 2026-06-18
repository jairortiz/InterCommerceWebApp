import { useMemo } from "react";
import { useCartStore } from "../store/cartStore";
import { calculateCartTotals } from "../lib/cartCalculations";

export function useCartTotals() {
  const items = useCartStore((state) => state.items);

  // Memoizamos: solo recalcula cuando cambian los items
  return useMemo(() => calculateCartTotals(items), [items]);
}
