import toast from "react-hot-toast";
import { useCartStore } from "../store/cartStore";
import { useParams, Link } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { sanitizeHtml } from "../lib/sanitize";


export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  const { data: product, isLoading, isError } = useProduct(productId);
  const addItem = useCartStore((state) => state.addItem);
  // Estado de carga
  if (isLoading) {    
    return (
      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <ProductSkeleton />
          <div className="flex flex-col gap-3">
            <div className="h-6 w-2/3 animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-full animate-pulse rounded bg-gray-200" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }
  
  // Estado de error / no encontrado (id inválido o 404 de la API)
  if (isError || !product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center">
        <h1 className="mb-2 text-xl font-bold">Producto no encontrado</h1>
        <p className="mb-4 text-gray-500">
          El producto que buscas no existe o no se pudo cargar.
        </p>
        <Link to="/" className="text-blue-600 underline">
          Volver al catálogo
        </Link>
      </div>
    );
  }
  // Render del producto  
  return (    
    <div className="mx-auto max-w-4xl px-4 py-6">
      <Link to="/" className="mb-4 inline-block text-sm text-blue-600 underline">
        ← Volver al catálogo
      </Link>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-lg bg-gray-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wide text-gray-400">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold">{product.title}</h1>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">
              ⭐ {product.rating} · Stock: {product.stock}
            </span>
          </div>
          {/* Descripción sanitizada con DOMPurify antes de inyectar HTML.
              Evita XSS si la API devolviera <script> u onerror inyectados. */}
          <div
            className="text-gray-700"
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.description) }}
          />

            <button
            type="button"
            onClick={() => {
              addItem(product);
              toast.success(`${product.title} agregado al carrito`);
            }}
            className="mt-4 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
