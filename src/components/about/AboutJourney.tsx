import React from "react";
import Journey from "../../assets/images/105.png";
import Button from "../common/Button";
import { ArrowRight } from "lucide-react";
import RightIceCream from "../../assets/images/product-rightimage.png (1).png"
import "./Aboutjourney.css";


const AboutJourney = () => {
	return (
		<section className="about-journey">
			<div className="about-journey-image-wrapper">
				<img
					src={Journey}
					alt=""
				/>
			</div>
			<div className="about-journey-content">
				<h2>
					Our <span>Journey</span> Began With a Simple Dream
				</h2>
				<p>
					Our goal is to make the best ice cream using only the finest, natural
					ingredients. From rich, creamy classics to adventurous new creations,
					every flavor is meticulously crafted in-house to ensure the highest
					quality and freshness.
				</p>
				<br />
				<p>
					We take pride in offering a diverse range of options, including
					dairy-free, vegan, and gluten-free choices, so everyone can find their
					perfect scoop.
				</p>
                <Button > Read More <ArrowRight size={24} color="white"/> </Button>
			</div>
            <img src={RightIceCream} className="banner" alt="" />

		</section>
	);
};

export default AboutJourney;
