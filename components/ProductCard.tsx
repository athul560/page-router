import Link from "next/link";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[]; // dummyjson.com provides `images` array
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg">
      <img
        src={product.images[0]}
        alt={product.title}
        className="h-40 mx-auto object-contain"
      />
      <h3 className="mt-2 font-semibold">{product.title}</h3>
      <p className="text-blue-600 font-bold">${product.price}</p>

      {/* ✅ Link styled as a button */}
      <Link
        href={`/products/${product.id}`}
        className="mt-2 bg-blue-600 text-white px-4 py-2 rounded inline-block text-center"
      >
        View
      </Link>
    </div>
  );
}

