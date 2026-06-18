import { memo } from "react";
import { Link } from "react-router-dom";
import type { Product } from "../types";

interface ProductCardProps{
  product: Product;
}

function ProductCardComponent({ product }: ProductCardProps){
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      <div className="flex flex-col gap-1 p-3">
        <span className="text-xs uppercase tracking-wide text-gray-400">
          {product.category}
        </span>
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
          {product.title}
        </h3>
        <p className="mt-1 text-base font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}

// React.memo justificado: en el grid renderizamos decenas de cards;
// al cargar más páginas (infinite scroll), las cards ya montadas no deben re-renderizar.
export const ProductCard = memo(ProductCardComponent);