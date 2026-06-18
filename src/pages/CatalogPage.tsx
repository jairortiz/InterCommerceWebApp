import { useCallback, useMemo } from "react";
import { useProductFilters } from "../hooks/useProductFilters";
import { useInfiniteProducts } from "../hooks/useInfiniteProducts";
import { useCategories } from "../hooks/useCategories";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { ProductGrid } from "../components/ProductGrid";
import { SearchBar } from "../components/SearchBar";
import { CategoryFilter } from "../components/CategoryFilter";

export default function CatalogPage() {
  const { filters, setFilter } = useProductFilters();
  const { data: categories = [] } = useCategories();

  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isError,
  } = useInfiniteProducts(filters);

  // Aplanamos todas las páginas en una sola lista de productos
  const products = useMemo(
    () => data?.pages.flatMap((page) => page.products) ?? [],
    [data]
  );

  // Handlers estables para los componentes memoizados
  const handleSearch = useCallback(
    (value: string) => setFilter("q", value),
    [setFilter]
  );
  const handleCategory = useCallback(
    (value: string) => setFilter("category", value),
    [setFilter]
  );
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const sentinelRef = useIntersectionObserver(loadMore, hasNextPage);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold">Catálogo</h1>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <SearchBar value={filters.q} onSearch={handleSearch} />
        <CategoryFilter
          categories={categories}
          value={filters.category}
          onChange={handleCategory}
        />
      </div>

      {isError && (
        <p className="text-red-600">Ocurrió un error al cargar los productos.</p>
      )}

      <ProductGrid
        products={products}
        isLoading={isLoading || isFetchingNextPage}
      />

      {/* Sentinel: cuando entra en viewport, carga la siguiente página */}
      <div ref={sentinelRef} className="h-10" />

      {!hasNextPage && products.length > 0 && (
        <p className="mt-6 text-center text-sm text-gray-400">
          No hay más productos.
        </p>
      )}
    </div>
  );
}
