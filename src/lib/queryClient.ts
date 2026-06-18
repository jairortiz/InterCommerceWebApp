import {QueryClient} from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,   //5 min: los productos no cambian seguido
      gcTime:1000 * 60 * 10,      //10 min en caché tras quedar inactivos
      retry: 2,                   //reintenta 2 veces ante fallo de red
      refetchOnWindowFocus: false //evita refetch agresivo al volver a la pestaña
    }
  }
})