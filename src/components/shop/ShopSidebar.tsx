import React from "react";
import "./Shop.css";

const categories = [
	{
		name: "Canned Ice Cream",
		count: 3,
	},
	{
		name: "Frozen Yoghurt",
		count: 5,
	},
	{
		name: "Ice Cream Cakes",
		count: 3,
	},
	{ name: "Milkshakes", count: 6 },
	{ name: "Popsicles", count: 4 },
	{ name: "Sundaes", count: 5 },
];

const ShopSidebar = () => {
	return (
		<aside className="shop-sidebar">
			<div className="sidebar-section">
				<h3>Categories</h3>
				<div className="category-list">
					{categories.map((category) => (
						<label key={category.name}>
							<input type="checkbox" />
							<span>
								{category.name} {category.count}
							</span>
						</label>
					))}
				</div>
			</div>
			<div className="sidebar-section">
				<h3>Filter By Price</h3>

				<div className="price-filter">
					<input
						type="range"
						min="5"
						max="50"
						defaultValue="50"
					/>

					<p>
						Range: <span>$5 - $50</span>
					</p>
				</div>
				<div className="sidebar-section">
					<h3>Featured Products</h3>

					<p className="sidebar-placeholder">
						I'LL BE BACKKKK
					</p>
				</div>
			</div>
		</aside>
	);
};

export default ShopSidebar;
