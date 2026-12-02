import { Star, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product, Popular } from "../../types/product";
import Button from "../common/Button";
import "./Product.css";
import { useCart } from "../../context/CartContext";

interface ProductCardProps {
	product?: Product;
	popular?: Popular;
}

const ProductCard = ({ product, popular }: ProductCardProps) => {
	const item = product || popular;
	const {addToCart} = useCart();

	if (!item) return null;

	return (
		<article className="product-card">
			<Link
				to={`/shop/${item.id}`}
				className="product-card-link"
			>
				<div className="productimage-wrapper">
					<img
						src={item.image}
						alt={item.name}
					/>
				</div>
				<div className="product-rating">
					<Star
						size={11}
						fill="#f5a623"
						color="#f3a623"
					/>
					<span>{item.rating}/5</span>
				</div>
				<h3 className="product-name">{item.name} </h3>
				<p className="product-price">${item.price.toFixed(2)}</p>
			</Link>
			<Button
				size="small"
				onClick={() => addToCart(item)}
			>
				Add to cart <ArrowRight />
			</Button>
		</article>
	);
};

export default ProductCard;
