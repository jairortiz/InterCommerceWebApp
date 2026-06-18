import { useSearchParams } from "react-router-dom";
import { useCallback, useMemo } from "react";

export interface ProductFilters{
  q: string;
  category: string;
}

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  //Leemos los filtros directamente desde la URL (fuente de la verdad)
  const filters = useMemo<ProductFilters>(
    () => ({
      q: searchParams.get("q") ?? "",
      category: searchParams.get("category") ?? "",      
    }),
    [searchParams]
  );

  //Actualiza un filtro; si queda vacío, lo removemos de la URL para mantenerla limpia
  const setFilter = useCallback(
    (key: keyof ProductFilters, value: string) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if(value) {
            next.set(key, value)
          } else {
            next.delete(key);
          }
          return next;
        },
        {replace: true}
      );
    },
    [setSearchParams]
  );

  const clearFilters = useCallback(() => {
    setSearchParams( new URLSearchParams(), {replace: true });
  }, [setSearchParams]);

  return { filters, setFilter, clearFilters}
}