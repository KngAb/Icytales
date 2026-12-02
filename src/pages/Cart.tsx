import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/cartSummary";

import "../components/cart/Cart.css";

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">

        <div className="cart-heading">
          <h1>Shopping Cart</h1>
          <p>Review your selected products</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={55} />

            <h2>Your cart is empty</h2>

            <p>
              You haven't added any delicious treats to your cart yet.
            </p>

            <Link to="/layout" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">

            {/* Cart Products */}
            <section className="cart-items-section">

              <div className="cart-table-header">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
              </div>

              <div className="cart-items">
                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                  />
                ))}
              </div>

              <div className="cart-bottom-actions">
                <Link to="/layout" className="continue-shopping">
                  Continue Shopping
                </Link>
              </div>

            </section>

            {/* Order Summary */}
            <aside className="cart-summary-section">
              <CartSummary />
            </aside>

          </div>
        )}

      </div>
    </main>
  );
};

export default Cart;