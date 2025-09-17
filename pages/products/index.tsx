import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  return (
    <Layout>
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.id}`}
              className="border p-4 rounded-lg hover:shadow-lg block"
            >
              <img
                src={p.images[0]}
                alt={p.title}
                className="h-48 w-full object-cover mb-2 rounded"
              />
              <h3 className="font-semibold">{p.title}</h3>
              <p className="text-blue-600 font-bold">${p.price}</p>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default ProductsPage;
