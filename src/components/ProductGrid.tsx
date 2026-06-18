import { ProductCard } from "./ProductCard";
import { ProductSkeleton }  from "./ProductSkeleton";
import type { Product } from "../types";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
}

const SKELETON_COUNT = 8;

export function ProductGrid({ products, isLoading }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}

      {/* Skeletons durante la carga inicial o al traer más páginas */}
      {isLoading &&
        Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <ProductSkeleton key={`skeleton-${i}`} />
        ))}
    </div>
  );
}