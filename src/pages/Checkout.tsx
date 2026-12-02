import React from "react";
import PageHeader from "../components/common/PageHeader";
import AddressInformation from "../components/checkout/AddressInformation";
import CheckoutSummary from "../components/checkout/CheckoutSummary";
import { Link } from "react-router-dom";
import "../components/checkout/Checkout.css";

const Checkout = () => {
	return (
		<main className="checkout-page">
			<PageHeader
				title="Checkout"
				currentPage={
					<>
						<Link to="/cart" >Cart </Link> /  Checkout
					</>
				}
			/>
			<section className="checkout">
                <AddressInformation />
			    <CheckoutSummary />
            </section>
		</main>
	);
};

export default Checkout;
