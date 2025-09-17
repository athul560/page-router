import { GetServerSideProps } from "next";
import Layout from "../components/Layout";
import Carousel from "../components/Carousel";
import ProductCard from "../components/ProductCard";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
}

interface HomeProps {
  products: Product[];
}

export default function HomePage({ products }: HomeProps) {
  return (
    <Layout>
      {/* Banner carousel */}
      <Carousel />

      {/* Featured Products */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=6");
    const data = await res.json();
    return { props: { products: data.products } };
  } catch (error) {
    return { props: { products: [] } };
  }
};
