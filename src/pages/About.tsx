import React from 'react'
import PageHeader from '../components/common/PageHeader'
import AboutJourney from '../components/about/AboutJourney'
import AboutMission from '../components/about/AboutMission'
import AboutStatistics from '../components/about/AboutStatistics'
import AboutTeam from '../components/about/AboutTeam'
import Newsletter from "../components/common/Newsletter";

const About = () => {
  return (
    <>
      <PageHeader title="About Us" currentPage='About Us'/>
      <AboutJourney />
      <AboutMission />
      <AboutStatistics />
      <AboutTeam />
      <Newsletter />
    </>
  )
}

export default About