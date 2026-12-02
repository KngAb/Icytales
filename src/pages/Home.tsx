
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import IntroSection from "../components/home/IntroSection";
import FeaturedProducts from '../components/home/FeaturedProducts';
import PerfectGelato from '../components/home/PerfectGelato';
import PromoBanner from '../components/home/PromoBanner';
import PopularProducts from '../components/home/PopularProducts';
import TestimonialCard from '../components/home/TestimonialCard';
import TestimonialSection from '../components/home/TestimonialSection';
import FAQsection from '../components/home/FAQSection';

const Home = () => {
  return (
    <>
    <HeroSection />
    <IntroSection/>
    <FeaturedProducts />
    <PerfectGelato />
    <PromoBanner />
    <PopularProducts />
    <TestimonialSection />
    <FAQsection />
    </>
  )
}

export default Home;