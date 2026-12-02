import { useCart } from "../../context/CartContext";
import Button from "../common/Button";
import { Link } from "react-router-dom";

const CartSummary = () => {
  const { subtotal, clearCart } = useCart();

  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="cart-summary">
      <h2>Cart Summary</h2>

      <div className="cart-summary-row">
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="cart-summary-row">
        <span>Shipping</span>
        <span>${shipping.toFixed(2)}</span>
      </div>

      <div className="cart-summary-divider"></div>

      <div className="cart-summary-row cart-summary-total">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <Button
        className="checkout-button"
        disabled={subtotal === 0}
      >
       <Link to="/cart/checkout"> Proceed to Checkout</Link>
      </Button>

      
    </div>
  );
};

export default CartSummary;