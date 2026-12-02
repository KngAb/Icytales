import React from 'react'
import Button from '../common/Button';
import { ArrowRight } from 'lucide-react';
import  PromoImage from "../../assets/images/promo-Image.png"
import  Triangle  from '../../assets/images/promo-triangle.png';
import  Wave  from '../../assets/images/promo-wave.png';
import  Cross  from '../../assets/images/promo-cross.png';
import "./PromoBanner.css"

const PromoBanner = () => {
  return (
    <section className="promo">
      <div className="promo-container">
        <div className="promo-content">
            <h1 className="promo-heading">
              Gelato Lovers' Special!
            </h1>
            <p>Buy Any Two Gelato Pints, Get one <span>Free!</span></p>
            <Button>Claim Offer <ArrowRight /> </Button>
        </div>
        <div className="promo-image">
            <img src={PromoImage} alt="Promo" />
        </div>
      </div>
      <img src={Wave} className='wave' alt="" />
         <img src={Cross} className='cross' alt="" />
        <img src={Triangle} className='tri' alt="" />
    </section>
  )
}

export default PromoBanner