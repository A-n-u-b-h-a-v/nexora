import { useCartOperations } from "../hooks/useCartOperations";
import { formatPrice } from "../utils/price";

export default function ProductCard({ product }) {
  const { addToCart } = useCartOperations();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    
    <div className="group flex flex-col items-center text-center cursor-default  ">
      <div className="relative w-full flex justify-center items-center overflow-hidden border bg-[#e3e7ea] border-black">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[350px] object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      
      
      <div className="mt-3 px-4 ">
  <h2 className="text-sm tracking-wide text-black font-light truncate w-60 mx-auto">
          {product.name}
        </h2>
  <p className="text-black text-sm mt-2 font-medium">{formatPrice(product.price)}</p>
      </div>

      <button
        onClick={handleAddToCart}
        className="opacity-0 group-hover:opacity-100 mt-3 text-xs tracking-widest bg-black text-white px-6 py-2 hover:bg-gray-800 transition-all duration-300 border border-black cursor-pointer"
      >
        ADD TO CART
      </button>
    </div>
  );
}
