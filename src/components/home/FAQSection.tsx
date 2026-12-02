import React from 'react'
import "./FAQ.css";

const FAQsection = () => {
  return (
    <section className="faq">
      <div className="faq-container">
        <div className="faq-heading">
          <h2>Frequently Asked <span>Questions</span></h2>
          <p>Some of the queries you want to know about us.</p>
        </div>
        <div className="faq-grid">
          <span>Do you offer dairy-free or vegan options?</span>
          <span>Can I order ice cream online?</span>
          <span>What ingredients do you use in your ice cream?</span>
          <span>Do you have nutritional information available?</span>
          <span>Do you have gluten-free ice cream?</span>
          <span>Can I book your store for private events?</span>
        </div>
      </div>
    </section>
  )
}

export default FAQsection