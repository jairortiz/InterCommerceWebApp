import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "../App";
import * as productService from "../services/productService";
import { useCartStore } from "../store/cartStore";
import type { Product } from "../types";

// Mockeamos la capa de servicios: el test no debe pegar a la API real
jest.mock("../services/productService");

const mockProduct: Product = {
  id: 1,
  title: "Producto de prueba",
  description: "Descripción",
  price: 10,
  discountPercentage: 0,
  rating: 4.5,
  stock: 50,
  category: "test",
  thumbnail: "thumb.jpg",
  images: [],
};

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/product/1"]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("Flujo: agregar al carrito y ver total actualizado", () => {
  beforeEach(() => {
    // Carrito limpio antes de cada test
    useCartStore.getState().clearCart();
    localStorage.clear();
    (productService.getProductById as jest.Mock).mockResolvedValue(mockProduct);
  });

  it("actualiza el total al agregar un producto", async () => {
    const user = userEvent.setup();
    renderApp();

    // Esperamos a que cargue el detalle del producto
    const addButton = await screen.findByRole("button", {
      name: /agregar al carrito/i,
    });

    // Acción: agregar al carrito
    await user.click(addButton);

    // Abrimos el drawer del carrito desde el header
    await user.click(screen.getByRole("button", { name: /abrir carrito/i }));

    // Verificación: el total = subtotal(10) + IVA 16%(1.60) = 11.60
    await waitFor(() => {
      expect(screen.getByText("$11.60")).toBeInTheDocument();
    });
  });
});
