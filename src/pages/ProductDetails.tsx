import { useParams } from "react-router-dom";
import { mockProducts } from "../data/mockProduct";
import ProductGallery from "../components/product-details/ProductGallery";
import type { Product } from "../types/product";
import "../components/product-details/ProductDetails.css";
import ProductInfo from "../components/product-details/ProductInfo";
import ProductTabs from "../components/product-details/ProductTabs";
import RelatedProducts from "../components/product-details/RelatedProducts";

const ProductDetails = () => {
	const { productId } = useParams();
	const product: Product | undefined = mockProducts.find(
		(item) => item.id === Number(productId),
	);
 
	if (!product) {
		return (
			<div className="product-not-found">
				<h2>Product Not Found</h2>
				<p>Sorry we couldn't find he product you're looking for</p>
			</div>
		);
	}
	return (
		<main className="product-details-page">
			<div className="product-details-container">
				<div className="product-details-main">
					<ProductGallery product={product} />
					<ProductInfo product={product} />
				</div>
				<ProductTabs />
				<RelatedProducts
					currentProductId={product.id}
				/>
			</div>
		</main>
	);
};

export default ProductDetails;
