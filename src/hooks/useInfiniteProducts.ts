import { useInfiniteQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import type { ProductsResponse } from "../types";
import type { ProductFilters } from "./useProductFilters";

const PAGE_SIZE = 20;

export function useInfiniteProducts(filters: ProductFilters) {
  return useInfiniteQuery({
    //La queryKey incluye los filtros: si cambian TanStack Query
    //trata esto como otra consulta y la cachea por separado
    queryKey: ["products", filters],
    initialPageParam: 0,
    queryFn: ({ pageParam }) =>
      getProducts({
        limit: PAGE_SIZE,
        skip: pageParam,
        q: filters.q || undefined,
        category: filters.category || undefined,
      }),
    getNextPageParam: (lastPage: ProductsResponse) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      //Si ya cargamos todo, devolvemos undefined -> no hay mas paginas
      return nextSkip < lastPage.total ? nextSkip : undefined
    },  
  });
}