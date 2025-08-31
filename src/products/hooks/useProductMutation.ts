import { useMutation, useQueryClient } from '@tanstack/react-query';
import { type Product, productActions } from "..";


export const useProductMutation = () => {

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: productActions.createProduct,

    // Optimistic update
    onMutate: (product) => {
      const optimisticProduct: Product = {
        id: Math.random(),
        ...product
      }

      queryClient.setQueryData<Product[]>(
        ['products', { 'filterKey': product.category }],
        (oldData) => oldData ? [...oldData, optimisticProduct] : [optimisticProduct]
      );

      return { optimisticProduct };
    },

    onSuccess: (product) => {
      console.log('Producto creado con éxito:', product);

      // Way 1: Invalidate related product queries to refresh data
      // queryClient.invalidateQueries({
      //   queryKey: ['products', { 'filterKey': product.category }]
      // });

      // Way 2: Update the product list in the cache
      queryClient.setQueryData<Product[]>(
        ['products', { 'filterKey': product.category }],
        (oldData) => oldData ? [...oldData, product] : [product]
      );
    },
    onSettled: () => {
      // console.log('Mutación finalizada');
    }
  });

  return mutation;
}
