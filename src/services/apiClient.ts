import axios, {AxiosError} from "axios";

export const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

// Error normalizado que consume la app
export interface ApiError {
  status: number | null;
  message: string;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status ?? null;

    let message: string;
    switch (status) {
      case 404:
        message = "El recurso solicitado no existe.";
        break;
      case 500:
      case 502:
      case 503:
        message = "El servidor tuvo un problema. Intenta más tarde.";
        break;
      case null:
        message = "Error de red. Verifica tu conexión.";
        break;
      default:
        message = "Ocurrió un error inesperado.";
    }

    const apiError: ApiError = { status, message };
    console.error(`[API Error] ${status ?? "network"}: ${error.message}`);

    // Rechazamos con el error normalizado para que la UI lo use
    return Promise.reject(apiError);
  }
);