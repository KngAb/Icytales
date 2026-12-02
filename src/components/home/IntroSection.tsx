import React from 'react'
import Intro from "../../assets/images/art-image.png.png";
import Link from "react-router-dom";
import Rightbottom from "../../assets/images/relive-rightbottomimage.png.png"
import Triangle from "../../assets/images/relive-triangle.png.png"
import { ArrowRight } from 'lucide-react';
import "./Intro.css";

const IntroSection = () => {
  return (
    <section className='intro-container'>
        <div className="intro-image">
            <img src={Intro} alt="" />
        </div>
        <div className="intro-content">
            <h1 className='heading'>
                Experience the <br /> Art of <span>Gelato</span>
            </h1>
            <br />
            <p>Handcrafted Flavours with Fresh, Local ingredients. </p>
            <br />
            <p>Enjoy gelato made with the finest ingredients and traditional techniques</p>    
            <br />
            <button>
                See Our Gelato Menu <ArrowRight size={19} />
            </button>
        </div>
        <img src={Triangle} alt="" className='triangle'/>
        <img src={Rightbottom} alt="" className='rig' />
    </section>
  )
}

export default IntroSection