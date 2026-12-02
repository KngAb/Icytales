import React from "react";
import { useCart } from "../../context/CartContext";

const CheckoutSummary = () => {
	const { cartItems, subtotal } = useCart();
	return (
		<aside className="checkout-summary">
			<div className="checkout-summary-header">
				<h3>Items</h3>
				<h3>Price</h3>
			</div>
			<div className="checkout-summary-products">
				{cartItems.map((item) => (
					<div
						className="checkout-summary-product"
						key={item.id}
					>
						<div className="product-info">
							<h4>
								{item.quantity} x {item.name}
							</h4>
						</div>
						<span className="product-price">
                            ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        
					</div>
				))}
			</div>
            <div className="summary-total">
                <h3>Grand Total</h3>
                <span>${subtotal.toFixed(2)}</span>
            </div>
		</aside>
	);
};

export default CheckoutSummary;
