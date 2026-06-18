import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../services/productService";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: Infinity, // las categorías casi nunca cambian -> no refetch
  });
}
