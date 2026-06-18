import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../services/productService";

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: Number.isFinite(id) && id > 0, // no dispara si el id es inválido
  });
}
