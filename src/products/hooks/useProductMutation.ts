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

    onSuccess: (product, _, context) => { 
      console.log('Producto creado');
      // second parameter is "variables" that we passed to the mutation
      // third parameter is "context" that we returned from onMutate
      // console.log({product, variables, context}); // From the parameters

      // Remove optimistic product queries from the cache
      queryClient.removeQueries({
        queryKey: ['product', context?.optimisticProduct.id]
      });

      // Way 1: Invalidate related product queries to refresh data
      // queryClient.invalidateQueries({
      //   queryKey: ['products', { 'filterKey': product.category }]
      // });

      // Way 2: Update the product list in the cache
      queryClient.setQueryData<Product[]>(
        ['products', { 'filterKey': product.category }],
        (oldData) => {
          if (!oldData) return [product];
          return oldData.map((cacheProduct) => 
            (cacheProduct.id === context.optimisticProduct.id ? product : cacheProduct)); // Replace the optimistic product with the one from the server

        }
      );
    },

    onError: (error, variables, context) => {
      console.log('Error creating product:', error);

      // Remove optimistic product queries from the cache
      queryClient.removeQueries({
        queryKey: ['product', context?.optimisticProduct.id]
      });

      // Rollback optimistic update
      queryClient.setQueryData<Product[]>(
        ['products', { 'filterKey': variables.category }],
        (oldData) => {
          if (!oldData) return [];
          return oldData.filter((cacheProduct) => cacheProduct.id !== context?.optimisticProduct.id);
        }
      );
    },

    onSettled: () => {
      // console.log('Mutación finalizada');
    }
  });

  return mutation;
}
