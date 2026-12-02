import React from 'react'
import Button from '../common/Button';
import { ArrowRight } from 'lucide-react';
import  MissionImage from "../../assets/images/mission-Image.png"
import  Triangle  from '../../assets/images/promo-triangle.png';
import  Wave  from '../../assets/images/promo-wave.png';
import  Cross  from '../../assets/images/promo-cross.png';
import "./AboutMission.css";

const AboutMission = () => {
  return (
    <section className="about-mission">
      <div className="about-mission-container">
        <div className="about-mission-content">
            <h1 className="about-mission-heading">
              Gelato Lovers' Special!
            </h1>
            <p>Buy Any Two Gelato Pints, Get one <span>Free!</span></p>
            <Button>Claim Offer <ArrowRight /> </Button>
        </div>
        <div className="about-mission-image">
            <img src={MissionImage} alt="about-mission" />
        </div>
      </div>
      <img src={Wave} className='wave' alt="" />
         <img src={Cross} className='cross' alt="" />
        <img src={Triangle} className='tri' alt="" />
    </section>
  )
}

export default AboutMission