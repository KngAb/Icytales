import React from 'react'
import Topcircle from "../../assets/images/top-circle.png"
import Icecream from "../../assets/images/ice-cream bottom-Image.png"
import Button from "../common/Button"
import { ArrowRight } from 'lucide-react'
import HeroImage from "../../assets/images/banner2-image.png.png"
import "./Hero.css"

const HeroSection = () => {
  return (
    <div className='hero-container' >
    
        <div className="content-container">
          <span className="top-circle">
            <img src={Topcircle} alt="" />
          </span>
          <h1>Artisan <br /> Gelato Shop</h1>
          <p>Experience the rich, creamy flavors of our artisan gelato creations</p>
          <Button>Discover Our Gelato Flavors <ArrowRight/> </Button>
          <span className="bottom-icecream">
            <img src={Icecream} alt="" />
          </span>
        </div>
      
     <div className="image-container">
        <img src={HeroImage} alt="" />
     </div>

    </div>
  )
}

export default HeroSection