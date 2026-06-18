import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { CartDrawer } from "./CartDrawer";

export function Layout() {
  const [isCartOpen, setCartOpen] = useState(false);
  // Cantidad total de ítems para el badge
  const itemCount = useCartStore((state) =>
    state.items.reduce((acc, item) => acc + item.quantity, 0)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-30 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold">
            InterCommerce
          </Link>
          <button
            type="button"
            aria-label="Abrir carrito"
            onClick={() => setCartOpen(true)}
            className="relative rounded-lg border px-3 py-2 text-sm"
          >
            🛒 Carrito
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <CartDrawer isOpen={isCartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
