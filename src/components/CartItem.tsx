import { memo } from "react";
import type { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemComponent({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { product, quantity } = item;

  return (
    <div className="flex gap-3 border-b border-gray-100 py-3">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-16 w-16 rounded object-cover"
      />
      <div className="flex flex-1 flex-col">
        <h4 className="text-sm font-medium line-clamp-1">{product.title}</h4>
        <span className="text-sm text-gray-500">
          ${product.price.toFixed(2)}
        </span>

        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
            className="h-6 w-6 rounded border text-sm"
          >
            −
          </button>
          <span className="w-6 text-center text-sm">{quantity}</span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
            className="h-6 w-6 rounded border text-sm"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => onRemove(product.id)}
            className="ml-auto text-xs text-red-500 underline"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export const CartItem = memo(CartItemComponent);
