import React from "react";
import { useState } from "react";

type Tabtype = "description" | "additional" | "reviews";

const ProductTabs = () => {
	const [activeTab, setActiveTab] = useState<Tabtype>("description");
	return (
		<section className="product-tabs">
			<div className="product-tabs-header">
				<button
					className={activeTab === "description" ? "active" : ""}
					onClick={() => setActiveTab("description")}
				>
					Description
				</button>
				<button
					className={activeTab === "additional" ? "active" : ""}
					onClick={() => setActiveTab("additional")}
				>
					Additional Information
				</button>
				<button
					className={activeTab === "reviews" ? "active" : ""}
					onClick={() => setActiveTab("reviews")}
				>
					Reviews
				</button>
			</div>
			<div className="product-tabs-content">
				{activeTab === "description" && (
					<div>
						<p>
							Ratione volurtatem serui nesciunt neaue porro quisquam est, qui
							dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
							sed quia non numquam eius modi tempora incidunt ut labore et
							dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam
							corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
							consequatur.
						</p>
						<p>
							Quia voluptas sit aspernatur aut odit aut fugit, sed quia
							consequuntur magni dolores eos qui ratione voluptatem sequi
							nesciunt porro quisquam est, qui dolore ipsum quia dolor sit amet,
							consectetur, adipisci velit, sed quia non numquam eius modi
							tempora incidunt ut labore et dolore magnam aliquam quaerat
							voluptate ruis aute irure dolor in reprehenderit.
						</p>
					</div>
				)}
        {activeTab === "additional" && (
					<div>
						<p>
							Add volurtatem serui nesciunt neaue porro quisquam est, qui
							dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
							sed quia non numquam eius modi tempora incidunt ut labore et
							dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam
							corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
							consequatur.
						</p>
						<p>
							Quia voluptas sit aspernatur aut odit aut fugit, sed quia
							consequuntur magni dolores eos qui ratione voluptatem sequi
							nesciunt porro quisquam est, qui dolore ipsum quia dolor sit amet,
							consectetur, adipisci velit, sed quia non numquam eius modi
							tempora incidunt ut labore et dolore magnam aliquam quaerat
							voluptate ruis aute irure dolor in reprehenderit.
						</p>
					</div>
				)}
        {activeTab === "reviews" && (
					<div>
						<p>
							 volurtatem serui nesciunt neaue porro quisquam est, qui
							dolorem ipsum quia dolor sit amet, consectetur, adipisci velit,
							sed quia non numquam eius modi tempora incidunt ut labore et
							dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam
							corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
							consequatur.
						</p>
						<p>
							Quia voluptas sit aspernatur aut odit aut fugit, sed quia
							consequuntur magni dolores eos qui ratione voluptatem sequi
							nesciunt porro quisquam est, qui dolore ipsum quia dolor sit amet,
							consectetur, adipisci velit, sed quia non numquam eius modi
							tempora incidunt ut labore et dolore magnam aliquam quaerat
							voluptate ruis aute irure dolor in reprehenderit.
						</p>
					</div>
				)}
			</div>
		</section>
	);
};

export default ProductTabs;
