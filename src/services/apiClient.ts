import axios, {AxiosError} from "axios";

export const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

//Interceptro de respuesta: manejo centralizado de errores 400/500
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    // Aquí centralizamos el logging / normalización del error.
    console.error(`[API Error] ${status?? "network"}: ${error.message}`)
    return Promise.reject(error);
  }
)