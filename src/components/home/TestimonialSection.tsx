import React from 'react'
import { testimonials } from '../../data/testimonials'
import TestimonialCard from './TestimonialCard'
import "./TestimonialSection.css";

const TestimonialSection = () => {
  return (
    <section className="testimonial">
      <div className="testimonial container">
          <div className="testimonial-heading">
            <h2>Hear From Our <span>Gelato</span> Enthusiasts</h2>
            <p>Read testimonials from those who have enjoyed our artisan gelato.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial)=>(
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
      </div>
    </section>
  )
}

export default TestimonialSection