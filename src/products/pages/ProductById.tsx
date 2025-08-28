import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { ProductCard } from "../components/ProductCard";


export const ProductById = () => {

  const { id } = useParams<{ id: string }>();
  const { product, isLoading } = useProduct({ id: Number(id) });

  return (
    <div className="flex-col">
      <h1 className="text-2xl font-bold">Producto</h1>
      {
        isLoading && <p>Cargando producto...</p>
      }
      {
        product && <ProductCard product={ product } fullDescription />
      }

    </div>
  )
}