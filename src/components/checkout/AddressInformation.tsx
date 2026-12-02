import React from "react";
import { Link } from "react-router-dom";
import Button from "../common/Button";
import { ArrowRight } from "lucide-react";

const AddressInformation = () => {
	return (
		<form
			action=""
			className="address-info"
		>
			<h4 className="Title">Billing Address:</h4>
			<div className="address-input-group">
				<div className="input-group">
					<div className="address-input">
						<label htmlFor="">First Name</label>
						<input type="text" />
					</div>
					<div className="address-input">
						<label htmlFor="">Last Name</label>
						<input type="text" />
					</div>
				</div>
				<div className="input-group">
					<div className="address-input">
						<label htmlFor="">Email</label>
						<input type="email" />
					</div>
					<div className="address-input">
						<label htmlFor="">State</label>
						<select
							name="state"
							id="sate"
						>
							<option value="#">Select State</option>
						</select>
					</div>
				</div>
				<div className="input-group">
					<div className="address-input">
						<label htmlFor="">City</label>
						<select
							name="city"
							id="city"
						>
							<option value="#">Select city</option>
						</select>
					</div>
					<div className="address-input">
						<label htmlFor="">Zip Postal Code</label>
						<input type="number" />
					</div>
				</div>
				<h4 className="Title">Payment Method:</h4>
				<div className="address-input-card">
					<input
						type="radio"
						placeholder=""
					/>
					Credit Card
				</div>
				<div className="address-input-number">
					<label htmlFor="">Card number</label>
					<input type="number" />
				</div>
				<div className="address-input" id="ad">
					<div className="exp-date">
						<label htmlFor="">Expiration Date</label>
						<div className="exp-input-group">
                            <select
							name="month"
							id="month"
						>
							<option value="#">Month</option>
						</select>
						<select
							name="year"
							id="year"
						>
						    <option value="#">Year</option>
						</select>
                        </div>
					</div>
					<div className="sec-code">
						<label htmlFor="">Security Code</label>
						<input
							type="password"
							name=""
							id=""
						/>
					</div>
				</div>
				<div className="address-input-cash">
					<input
						type="radio"
						name="cash"
						id="cash"
						placeholder=""
					/>
					Cash On Delivery
				</div>
			</div>
			<p className="consent">
				By clicking the button, you agree to the{" "}
				<Link to="/conditions">
					<span>Terms and Conditions</span>
				</Link>
			</p>
            <br />
			<Button>
				Place Order Now <ArrowRight />
			</Button>
		</form>
	);
};

export default AddressInformation;
