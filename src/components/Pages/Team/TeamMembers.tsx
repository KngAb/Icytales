import React from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { teams } from "../../../data/teams";


const TeamMembers = () => {
    const carouselRef = useRef<HTMLDivElement>(null);
        
            const scrollCarousel = (direction: "left" | "right") => {
                if (!carouselRef.current) return;
                const scrollAmount = 320; 
                carouselRef.current.scrollBy({
                    left: direction === "left" ? -scrollAmount : scrollAmount,
                    behavior: "smooth",
                });
            };
        
  return (
    <section className="team-members" style={{paddingBottom: "12vh" }}>
        <div className="about-team-heading">
				<h2>
					Our <span>Team</span> Members
				</h2>
				<p>Get to know the friendly faces behind your favorite flavors.</p>
			</div>
			<div className="carousel-wrapper">
				<ArrowLeft onClick={()=>scrollCarousel("left")} />
				<div className="about-team-grid" ref={carouselRef}>
					{teams.map((team) => (
						<div
							className="team-card"
							key={team.id}
						>
							<img
								src={team.image}
								alt=""
							/>
							<h3>{team.name}</h3>
							<h4>{team.role}</h4>
							<div className="team-socials">
								<span>
									<FontAwesomeIcon
										className="icon"
										icon={faFacebook}
									/>
								</span>
								<span>
									<FontAwesomeIcon
										className="icon"
										icon={faInstagram}
									/>
								</span>
								<span>
									<FontAwesomeIcon
										className="icon"
										icon={faYoutube}
									/>
								</span>
							</div>
						</div>
					))}
				</div>
                <ArrowRight onClick={()=>scrollCarousel("right")} />
			</div>
    </section>
  )
}

export default TeamMembers