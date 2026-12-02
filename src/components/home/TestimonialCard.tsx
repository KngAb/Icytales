import { Testimonial } from "../../types/testimonial";
import { Star } from "lucide-react";
import Quote from "../../assets/images/quote-image.png"
import "./TestimonialCard.css"
import React from 'react'

interface CardProp{
    testimonial: Testimonial;
}

const TestimonialCard = ({testimonial}: CardProp) => {
  return (
    <article className="testimonial-card">
        <div className="quote">
            <img src={Quote} alt="Quote Image" />
        </div>
        <div className="comment">
            <p>{testimonial.comment}</p>
        </div>
        <div className="profile-card">
            <div className="profile">
                <img src={testimonial.profile} alt="Profile Image" />
            </div>
            <div className="profile-data">
                <div className="stars">
                    <Star size={11} fill="#f5a623" color="#f3a623" /> <Star size={11} fill="#f5a623" color="#f3a623" /> <Star size={11} fill="#f5a623" color="#f3a623" /> <Star size={11} fill="#f5a623" color="#f3a623" /> <Star size={11} fill="#f5a623" color="#f3a623" />
                </div>
                <h4>{testimonial.name}</h4>
                <h5>{testimonial.role}</h5>
            </div>
        </div>
    </article>
  )
}

export default TestimonialCard