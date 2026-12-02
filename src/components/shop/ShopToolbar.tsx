import React from "react";
import { Search, Grid3x3, List } from "lucide-react";
import { ViewMode } from "../../pages/ShopLayout";

interface ShopToolbarProps {
	resultCount: number;
	viewMode: ViewMode;
	setViewMode: (mode: ViewMode) => void;
}

const ShopToolbar = ({
	resultCount,
	viewMode,
	setViewMode,
}: ShopToolbarProps) => {
	return (
		<div className="shop-toolbar">
			<div className="shop-search">
				<input
					type="search"
					placeholder="Search"
					aria-label="Search products"
				/>
				<Search size={16} />
			</div>
			<div className="shop-view-toggle">
				<button
					className={viewMode === "grid" ? "active" : ""}
					onClick={() => setViewMode("grid")}
					aria-label="Grid view"
					aria-pressed={viewMode === "grid"}
				>
					<Grid3x3 size={30} />
				</button>
				<button
					className={viewMode === "list" ? "active" : ""}
					onClick={() => setViewMode("list")}
					aria-label="List view"
					aria-pressed={viewMode === "list"}
				>
					<List size={30} />
				</button>
			</div>
			<p className="shop-result-count">
				Showing 1-{Math.min(resultCount, 18)} of {resultCount} results
			</p>
			<div className="shop-sort">
				<select
					defaultValue="default"
					aria-label="Sort products"
				>
					<option value="default">Default Sorting</option>
					<option value="name">Sort by name</option>
					<option value="price-low">Price: Low to High</option>
					<option value="price-high">Price: High to Low</option>
					<option value="rating">Sort by rating</option>
				</select>
			</div>
		</div>
	);
};

export default ShopToolbar;
