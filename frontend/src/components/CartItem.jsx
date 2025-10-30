import { useCartOperations } from "../hooks/useCartOperations";
import { getUnitPrice } from "../utils/price";

export default function CartItem({ item, onRemove }) {
  const { updateQuantity } = useCartOperations();

  const product = (item && item.productId) ? item.productId : { name: 'Unknown product', image: '', price: 0, _id: null };
  const unit = getUnitPrice(product.price);
  const totalPrice = (unit * item.qty).toLocaleString('en-IN');
  
  return (
    <div className="flex justify-between items-center bg-white p-4 border border-black mb-3" role="listitem">
      <div className="flex items-center gap-3">
        
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-16 bg-[#e3e7ea] h-16 object-contain border border-black"
          />
        
        <div>
          <p className="font-light">{product.name}</p>
          <div className="flex items-center gap-2 mt-2" role="group" aria-label="Item quantity">
            <button
              onClick={() => updateQuantity(item._id, Math.max(1, item.qty - 1), product._id)}
              className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 border border-black disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={item.qty <= 1}
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="text-sm w-8 text-center" aria-label="Current quantity">{item.qty}</span>
            <button
              onClick={() => updateQuantity(item._id, Math.min(99, item.qty + 1), product._id)}
              className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-100 border border-black disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={item.qty >= 99}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className="font-light" aria-label="Total price">
          ₹ {totalPrice}
        </span>
        <button
          onClick={() => onRemove(item._id)}
          className="border border-black px-5 py-2 text-sm font-light hover:bg-gray-100"
          aria-label={`Remove ${product.name} from cart`}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
