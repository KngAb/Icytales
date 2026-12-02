import ProductCard from "./ProductCard";
import { popularProduct } from "../../data/mockProduct";
import "./Popular.css";
import Left from "../../assets/images/banner-lefttopimage.png.png";
import React from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import{useRef} from "react";

const PopularProducts = () => {
    const carouselRef = useRef<HTMLDivElement>(null);

    const scrollCarousel = (direction: "left" | "right") => {
		if (!carouselRef.current) return;
		const scrollAmount = 700; // Adjust to match your ProductCard width + gap
		carouselRef.current.scrollBy({
			left: direction === "left" ? -scrollAmount : scrollAmount,
			behavior: "smooth",
		});
	};

	
	return (
		<section className="popular-product">
			<div className="popular-container">
				<div className="popular-heading">
					<h2>
						Most Popular <span>Gelato</span> Flavors
					</h2>
					<p>Discover the gelato flavors that our customers love the most.</p>
				</div>
				<div className="carousel-wrapper">
					<ArrowLeft className="carousel-btn" onClick={()=>{scrollCarousel("left")} }/>
					<div className="popular-grid" ref={carouselRef}>
						{popularProduct.map((popular) => (
							<ProductCard
								key={popular.id}
								popular={popular}
							/>
						))}
					</div>
                    <ArrowRight className="carousel-btn" onClick={()=>{scrollCarousel("right")} } />

				</div>
			</div>
			<img
				src={Left}
				className="left"
				alt=""
			/>
		</section>
	);
};

export default PopularProducts;
