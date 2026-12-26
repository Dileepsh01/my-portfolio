
import React from 'react'
import '../css/About.css'

const About = () => {

  const achievements = [
    {
      number: '01+',
      title: 'Year Experience',
      description: 'Professional Data Analytics'
    },
    {
      number: '06+',
      title: 'Projects',
      description: 'Practical Projects Completed'
    },
    {
      number: '7.5/10',
      title: 'B.Tech GPA',
      description: 'Computer Science Engineering'
    },
    {
      number: '2026',
      title: 'Certified',
      description: 'NIIT Foundation'
    }
  ]

  return (
    <section className="about-section" id="about">

      <div className="container">

        {/* Section Heading */}
        <div className="section-title" data-aos="fade-up">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        {/* About Content */}
        <div className="about-container">

          <div className="about-content">

            <h3>
              Turning Data Into Insights
              <span> & Ideas Into Applications</span>
            </h3>

            <p>
              I am Dileep Kumar Shah, a passionate Data Analyst
              and Full Stack Developer with an interest in
              business intelligence, data analytics and
              modern web development.
            </p>

            <p>
              I have 1 year of professional experience as a
              Data Analyst at Arriba Inclusive Finance Pvt. Ltd.
              I enjoy working with SQL, Excel, Power BI and
              Python to transform raw data into meaningful
              business insights.
            </p>

            <p>
              Along with analytics, I am developing my
              Full Stack Development expertise using React,
              Node.js, Express.js, MongoDB and MySQL.
            </p>

            <a href="#contact" className="about-btn">
              Let's Connect <span>↗</span>
            </a>

          </div>

          {/* Achievement Cards */}
          <div className="about-achievements" >

            {achievements.map((item, index) => (
              <div className="achievement-card" key={index}   data-aos="fade-up"
  data-aos-delay={index * 150}>

                <h3>{item.number}</h3>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default About
