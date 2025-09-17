import { GetServerSideProps } from "next";
import Layout from "../../components/Layout";
import { useCart } from "../../context/CartContext";

interface ProductDetailProps {
  product: {
    id: number;
    title: string;
    description: string;
    price: number;
    images: string[];
  } | null;
}

export default function ProductDetailPage({ product }: ProductDetailProps) {
  const { addToCart } = useCart();

  if (!product) {
    return (
      <Layout>
        <p>Product not found.</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-96 object-contain rounded"
        />
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-xl text-blue-600 font-semibold mb-4">
            ${product.price}
          </p>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params!;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    if (!res.ok) throw new Error("Product not found");
    const product = await res.json();
    return { props: { product } };
  } catch {
    return { props: { product: null } };
  }
};
