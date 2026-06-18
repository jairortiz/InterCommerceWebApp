import { apiClient } from "./apiClient";
import { type Category, type Product, type ProductsResponse } from "../types";

interface GetProductsParams {
  limit?: number;
  skip?: number;
  q?: string;
  category?: string;
}

export async function getProducts(
  params: GetProductsParams = {} 
): Promise<ProductsResponse> {
  const { limit = 20, skip = 0, q, category} = params;
  //Busqueda por texto  -> endpoint / search
  if(q){
    const { data } = await apiClient.get<ProductsResponse>("/products/search", {
      params: {q, limit, skip},
    });
    return data;
  }
  //Filtro por categoría -> endpoint /category/{slug}
  if(category){
    const { data } = await apiClient.get<ProductsResponse>(
      `/products/category/${category}`,
      {params: {limit, skip}}
    );
    return data;
  }

  // Listado general
  const { data } = await apiClient.get<ProductsResponse>("/products", {
    params: {limit, skip}
  })
  return data;
}

export async function getProductById(id: number): Promise<Product>{
  const {data} = await apiClient.get<Product>(`/products/${id}`);
  return data;
}

export async function getCategories() : Promise<Category[]> {
  const {data} = await apiClient.get<Category[]>("/products/categories");
    return data;  
}


  

