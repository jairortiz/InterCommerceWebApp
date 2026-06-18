import type { Product } from "./product";

// Un ítem del carrito: el producto + la cantidad elegida
export interface CartItem {
  product: Product;
  quantity: number;
}

// Resultado de los cálculos del carrito
export interface CartTotals {
  totalItems: number;
  subtotal: number;
  tax: number;
  total: number;
}