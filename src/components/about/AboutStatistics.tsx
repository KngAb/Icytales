import React from 'react'
// import type { Statistic } from '../../types/statistics';
import { stats } from '../../data/statistics';
import "./AboutStatistics.css"

const AboutStatistics = () => {
  return (
    <section className="statistics">
        <div className="statistics heading">
            <h2>Our <span>Statistics</span></h2>
            <p>What makes us special through our impressive statistics.</p>
        </div>
        <div className="statistics-grid">
            {stats.map((stat)=>(
                <div className="statistics-card" key={stat.id}>
                    <h3>
                        {stat.value}
                        <sup>{stat.suffix}</sup>
                    </h3>
                    <p>{stat.label}</p>
                </div>
            ))}
        </div>
    </section>
  )
}

export default AboutStatistics