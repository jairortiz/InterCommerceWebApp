# InterCommerce Web App

SPA de e-commerce construida con React + TypeScript que consume la API de [DummyJSON](https://dummyjson.com). Incluye catálogo con scroll infinito y filtros persistentes en la URL, detalle de producto y carrito con persistencia.

## 🔗 Demo en vivo

https://inter-commerce-web-app-eight.vercel.app?_vercel_share=kxVl0rT8yC5ECco0z9ITDoTDFYoBIW81

## 🧱 Stack y justificación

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

## 🏗️ Arquitectura (separación de capas)

```text
src/
├── services/   # Capa de red: cliente axios + interceptores. Solo HTTP.
├── hooks/      # Lógica de negocio: custom hooks y consumo de estado.
├── store/      # Estado global del carrito (Zustand + persist).
├── lib/        # Utilidades puras: cálculos del carrito, sanitización, queryClient.
├── components/ # UI pura y de composición. Sin lógica de negocio.
├── pages/      # Composición de vistas (arman componentes + hooks).
└── types/      # Interfaces TypeScript (API, carrito, props).
```

**Principio:** los componentes no contienen lógica de negocio. Los cálculos del carrito (subtotal, impuestos, total) viven en `lib/cartCalculations.ts` como funciones puras; la vista solo consume el resultado vía `useCartTotals`.

## ⚙️ Decisiones técnicas

- **Filtros en la URL:** `useProductFilters` usa `useSearchParams` como única fuente de verdad. Recargar o compartir el enlace conserva búsqueda y categoría.
- **Infinite Scroll:** `useInfiniteQuery` + `IntersectionObserver` (`useIntersectionObserver`) con `rootMargin` para precargar antes del borde.
- **Caché:** `staleTime` de 5 min para productos; categorías con `staleTime: Infinity`.
- **Optimización:** `React.memo` en items de listas, `useCallback` en handlers que bajan a componentes memoizados, `useMemo` para listas/cálculos derivados. No se usó `useCallback` en las acciones de Zustand porque ya son referencialmente estables.
- **Errores:** interceptor de axios normaliza 404/500/red; Error Boundary global captura errores de render; ruta `*` para 404 de navegación.

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Entorno de desarrollo
npm run dev

# 3. Build de producción
npm run build

# 4. Preview del build
npm run preview
```

## 🧪 Pruebas

```bash
npm test
```

Incluye un test de integración (Jest + React Testing Library) que verifica el flujo: **agregar al carrito → total actualizado**.

## 📡 API

- Listado/filtros: `https://dummyjson.com/products` (`limit`, `skip`, `/search?q=`)
- Detalle: `https://dummyjson.com/products/{id}`

---

## 🤔 Preguntas de profundidad técnica

### 1. Hydration / Caché en un entorno Next.js (SSR)

Migraría el fetching a Server Components o `getServerSideProps` y usaría el patrón de **hidratación de TanStack Query**:

1. En el servidor creo un `QueryClient` y hago `prefetchQuery` de los datos de la página (catálogo inicial, detalle de producto).
2. Serializo el estado con `dehydrate(queryClient)` y lo paso al cliente.
3. En el cliente envuelvo el árbol con `<HydrationBoundary state={dehydratedState}>`.

Así el HTML llega con datos (SEO + first paint), y al hidratar, React Query **reutiliza la caché del servidor sin refetch** hasta que los datos queden `stale`. El carrito (Zustand + LocalStorage) seguiría siendo client-only: se inicializa tras la hidratación para evitar mismatches servidor/cliente (con un guard de `isMounted` o `skipHydration`).

### 2. Sanitización de HTML en la descripción (XSS)

Nunca inyecto HTML crudo de la API. Uso **DOMPurify** (`lib/sanitize.ts`):

```ts
DOMPurify.sanitize(dirty, { ALLOWED_TAGS: [...], ALLOWED_ATTR: [] });
```

Esto elimina `<script>`, atributos de evento (`onerror`, `onclick`), URIs `javascript:` y demás vectores. Aplico además una **allowlist** de etiquetas de formato (defensa en profundidad) antes de pasar el resultado a `dangerouslySetInnerHTML`. Si no necesitara renderizar HTML, lo más seguro es dejarlo como texto plano (JSX ya lo escapa). En producción lo complementaría con una cabecera **Content-Security-Policy**.

### 3. Escalabilidad: carrito para múltiples tiendas simultáneas

Refactorizaría el store de un único carrito a un **mapa de carritos por tienda**:

```ts
interface MultiStoreCart {
  carts: Record<StoreId, CartItem[]>;
  addItem: (storeId: StoreId, product: Product, qty?: number) => void;
  // ...las acciones reciben storeId
}
```

- Las acciones reciben `storeId` y operan sobre `carts[storeId]`.
- Los selectores y `calculateCartTotals` se parametrizan por tienda (`useCartTotals(storeId)`), manteniendo los cálculos puros.
- `persist` serializa el mapa completo, con `partialize` si alguna tienda no debe persistir.
- Para aislar features por tienda usaría **factories de stores** (`createStore` por instancia) expuestas vía Context si las tiendas necesitaran vivir en árboles de React independientes. Esto evita colisiones de estado y permite escalar a N tiendas sin reescribir la lógica de negocio.
