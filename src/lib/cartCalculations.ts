import type { CartItem, CartTotals } from "../types";

// Tasa de impuesto (ej. 19%). Centralizada aquí, no esparcida en la UI.
export const TAX_RATE = 0.16;

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return {
    totalItems,
    subtotal: round(subtotal),
    tax: round(tax),
    total: round(total),
  };
}

// Redondeo a 2 decimales para evitar errores de coma flotante
function round(value: number): number {
  return Math.round(value * 100) / 100;
}
