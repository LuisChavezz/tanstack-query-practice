import { sleep } from "../../utils/sleep";
import { productsApi } from "../api/products.api";
import type { Product } from "../interfaces/product";

interface GetProductsOptions {
  filterKey?: string;
}

export const getProducts = async ({ filterKey }: GetProductsOptions): Promise<Product[]> => {

  await sleep(1500);

  const { data } = await productsApi.get<Product[]>(
    "/products",
    {
      params: {
        ...(filterKey && { category: filterKey }) // Filter products by category if filterKey is provided
      }
    }
  );

  return data;
}

export const getProductById = async (id: number): Promise<Product> => {

  // await sleep(1500);

  const { data } = await productsApi.get<Product>(
    `/products/${id}`
  );

  return data;
}

export const createProduct = async (product: Omit<Product, "id">) => {
  await sleep(1500);

  // throw new Error("Error creating product"); // Simulate error

  const { data } = await productsApi.post<Product>(
    "/products",
    product
  );

  return data;
}