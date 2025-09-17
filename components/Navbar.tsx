import Link from "next/link";
import { useCart } from "../context/CartContext";
import { ShoppingCart } from "lucide-react"; 

export default function Navbar() {
  const { cart } = useCart();
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-xl font-bold">
        HELCART
      </Link>

      <div className="space-x-6 flex items-center">
        <Link href="/products">Products</Link>
        <Link href="/about">About Us</Link>
        <Link href="/contact">Contact</Link>

        
        <Link href="/cart" className="relative flex items-center">
          <ShoppingCart size={22} />
          {totalQty > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-2">
              {totalQty}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

