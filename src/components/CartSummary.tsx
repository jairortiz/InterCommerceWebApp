import type { CartTotals } from "../types";

interface CartSummaryProps {
  totals: CartTotals;
}

export function CartSummary({ totals }: CartSummaryProps) {
  return (
    <div className="space-y-1 border-t border-gray-200 pt-3 text-sm">
      <div className="flex justify-between">
        <span className="text-gray-500">Productos</span>
        <span>{totals.totalItems}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-500">Subtotal</span>
        <span>${totals.subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="text-gray-500">Impuestos (16%)</span>
        <span>${totals.tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-base font-bold">
        <span>Total</span>
        <span>${totals.total.toFixed(2)}</span>
      </div>
    </div>
  );
}
