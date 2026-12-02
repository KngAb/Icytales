import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "../../types/cart";
import { useCart } from "../../context/CartContext";

const CartItem = ({ item }: { item: CartItemType }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">

      <div className="cart-item-product">
        <img src={item.image} alt={item.name} />

        <div className="cart-item-details">
          <h3>{item.name}</h3>
          <button
            className="cart-item-remove"
            onClick={() => removeFromCart(item.id)}
          >
            <Trash2 size={14} />
            Remove
          </button>
        </div>
      </div>

      <p className="cart-item-price">
        ${item.price.toFixed(2)}
      </p>

      <div className="cart-item-quantity">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity === 1}
          aria-label="Decrease quantity"
        >
          <Minus size={13} />
        </button>

        <span>{item.quantity}</span>

        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus size={13} />
        </button>
      </div>

      {/* Item total */}
      <p className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </p>

    </div>
  );
};

export default CartItem;