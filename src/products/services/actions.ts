import { sleep } from "../../utils/sleep";
import { productsApi } from "../api/products.api";
import type { Product } from "../interfaces/product";

interface GetProductsOptions {
  filterKey?: string;
}

export const getProducts = async ({ filterKey }: GetProductsOptions) => {

  await sleep(1500);

  const { data } = await productsApi.get<[Product[]]>(
    "/products",
    {
      params: {
        ...(filterKey && { category: filterKey }) // Filter products by category if filterKey is provided
      }
    }
  );

  return data[0];
}