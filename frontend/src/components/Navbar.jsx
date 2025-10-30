import { Link, useLocation } from "react-router-dom";
import { useSelector } from 'react-redux';

export default function Navbar() {
  const path = useLocation().pathname;
  const itemCount = useSelector(state => state.cart.itemCount);

  return (
    <nav className="flex justify-between items-center px-8 py-4 font-extralight bg-white">
      <a href="/" className="text-2xl  border-b-1 text-black cursor-pointer">Vibe Commerce</a>
      <div className="flex gap-6 items-center text-black">
        <Link className={path === "/" ? "font-medium" : ""} to="/">Products</Link>
        <Link className="relative" to="/cart">
          <span className={path === "/cart" ? "font-medium" : ""}>Cart</span>
          {itemCount > 0 && (
            <span className="absolute -top-3 -right-3 bg-black text-white w-4 h-4 flex items-center justify-center text-xs">
              {itemCount}
            </span>
          )}
        </Link>
        <Link className={path === "/checkout" ? "font-medium" : ""} to="/checkout">Checkout</Link>
      </div>
    </nav>
  );
}
