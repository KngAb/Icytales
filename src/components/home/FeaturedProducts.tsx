import { mockProducts } from "../../data/mockProduct";
import ProductCard from "./ProductCard";
import SideImage from "../../assets/images/product-rightimage.png (1).png";
import "./Featured.css";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const FeaturedProducts = () => {
	const carouselRef = useRef<HTMLDivElement>(null);
  

	
	const scrollCarousel = (direction: "left" | "right") => {
		if (!carouselRef.current) return;
		const scrollAmount = 320; // Adjust to match your ProductCard width + gap
		carouselRef.current.scrollBy({
			left: direction === "left" ? -scrollAmount : scrollAmount,
			behavior: "smooth",
		});
	};

	return (
		<section className="featured-products">
			<div className="featured-container">
				<div className="featured-heading">
					<h2>
						Our <span>Artisan Gelato</span> Flavors
					</h2>

					<p>Check out our selection of artisanal gelato flavors</p>
				</div>
				<div className="carousel-wrapper">
          <ArrowLeft type="button"
						className="carousel-btn prev"
						onClick={() => scrollCarousel("left")}
						aria-label="Previous flavors" />
					<div className="featured-grid" ref={carouselRef}>
						{mockProducts.map((product) => (
							<ProductCard
								key={product.id}
								product={product}
							/>
						))}
					</div>
          
          <ArrowRight type="button"
						className="carousel-btn next"
						onClick={() => scrollCarousel("right")}
						aria-label="Next flavors"/>
				</div>
			</div>
			<div className="image-wrapper">
				<img	src={SideImage} alt=""	/>
			</div>
		</section>
	);
};

export default FeaturedProducts;
