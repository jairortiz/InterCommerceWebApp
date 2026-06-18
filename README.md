# InterCommerce Web App

SPA de e-commerce construida con React + TypeScript que consume la API de
[DummyJSON](https://dummyjson.com). Incluye catálogo con scroll infinito y
filtros persistentes en la URL, detalle de producto y carrito con persistencia.

## Demo en vivo
<[URL de Vercel/Netlify](https://inter-commerce-web-cyqhtfqt6-connect-ai-s-projects.vercel.app/)>

## Stack y justificación

| Librería | Uso | Por qué |
|---|---|---|
| **Vite** | Build/dev server | Arranque y HMR muy rápidos; build moderno ESM. |
| **TypeScript** | Tipado | Interfaces estrictas para API, carrito y props. Cero `any`. |
| **TanStack Query** | Estado de servidor | Caché, reintentos, invalidación y `useInfiniteQuery` para el scroll infinito. |
| **React Router** | Routing | Rutas dinámicas (`/product/:id`) y `useSearchParams` para filtros en la URL. |
| **Zustand** | Estado global (carrito) | Mínimo boilerplate; acciones estables; middleware `persist` para LocalStorage. |
| **Tailwind CSS** | Estilos | Diseño Mobile First rápido y consistente. |
| **Axios** | Cliente HTTP | Interceptores para manejo centralizado de errores. |
| **react-hot-toast** | Feedback | Toasts al agregar al carrito, sin reinventar el componente. |
| **DOMPurify** | Seguridad | Sanitiza HTML de la descripción (prevención de XSS). |
| **react-error-boundary** | Robustez | Error Boundary global declarativo. |
| **Jest + RTL** | Testing | Test de integración del flujo de carrito. |

##  Arquitectura (separación de capas)

src/
├── services/   # Capa de red: cliente axios + interceptores. Solo HTTP.
├── hooks/      # Lógica de negocio: custom hooks y consumo de estado.
├── store/      # Estado global del carrito (Zustand + persist).
├── lib/        # Utilidades puras: cálculos del carrito, sanitización, queryClient.
├── components/ # UI pura y de composición. Sin lógica de negocio.
├── pages/      # Composición de vistas (arman componentes + hooks).
└── types/      # Interfaces TypeScript (API, carrito, props).

**Principio:** los componentes no contienen lógica de negocio. Los cálculos del
carrito (subtotal, impuestos, total) viven en `lib/cartCalculations.ts` como
funciones puras; la vista solo consume el resultado vía `useCartTotals`.

## Decisiones técnicas

- **Filtros en la URL:** `useProductFilters` usa `useSearchParams` como única
  fuente de verdad. Recargar o compartir el enlace conserva búsqueda y categoría.
- **Infinite Scroll:** `useInfiniteQuery` + `IntersectionObserver`
  (`useIntersectionObserver`) con `rootMargin` para precargar antes del borde.
- **Caché:** `staleTime` de 5 min para productos; categorías con `staleTime: Infinity`.
- **Optimización:** `React.memo` en items de listas, `useCallback` en handlers que
  bajan a componentes memoizados, `useMemo` para listas/cálculos derivados. No se
  usó `useCallback` en las acciones de Zustand porque ya son referencialmente estables.
- **Errores:** interceptor de axios normaliza 404/500/red; Error Boundary global
  captura errores de render; ruta `*` para 404 de navegación.

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Entorno de desarrollo
npm run dev

# 3. Build de producción
npm run build

# 4. Preview del build
npm run preview
