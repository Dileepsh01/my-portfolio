
import React from 'react'
import '../css/Education.css'

const educationData = [
  {
    id: 1,
    type: 'DEGREE',
    icon: '🎓',
    title: 'Bachelor of Technology (B.Tech)',
    subtitle: 'Computer Science & Engineering',
    institute: 'Takshshila Institute of Engineering & Technology, Jabalpur',
    university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya, Bhopal',
    duration: '2021 – 2025',
    score: '8 / 10',
    description:
      'Studied computer science fundamentals, programming, databases, software development and core engineering concepts.'
  }
]

const certifications = [
  {
    id: 1,
    icon: '🏆',
    title: 'Data Analyst',
    organization: 'NIIT Foundation',
    year: '2026',
    description:
      'Completed professional training in Data Analytics and earned a Data Analyst certification from NIIT Foundation.'
  }
]

const Education = () => {
  return (
    <section className="education-section" id="education">

      <div className="container">

        {/* Section Heading */}

        <div className="section-title">
          <p>MY ACADEMIC BACKGROUND</p>

          <h2>
            Education <span>& Certifications</span>
          </h2>

          <div className="education-subtitle">
            My academic journey and professional learning achievements.
          </div>
        </div>

        {/* Education */}

        <div className="education-group">

          <div className="education-heading">
            <span>01 / ACADEMIC JOURNEY</span>

            <h3>
              My <span>Education</span>
            </h3>
          </div>

          <div className="education-grid">

            {educationData.map((item, index) => (
              <div
                className="education-card"
                key={item.id}
                style={{
                  animationDelay: `${index * 150}ms`
                }}
              >

                <div className="education-card-top">

                  <span className="education-icon">
                    {item.icon}
                  </span>

                  <span className="education-type">
                    {item.type}
                  </span>

                </div>

                <h3>{item.title}</h3>

                <h4>{item.subtitle}</h4>

                <p className="education-institute">
                  {item.institute}
                </p>

                <p className="education-university">
                  <strong>Affiliated to:</strong> {item.university}
                </p>

                <p className="education-description">
                  {item.description}
                </p>

                <div className="education-details">

                  <div className="education-detail-item">
                    <small>Duration</small>
                    <strong>{item.duration}</strong>
                  </div>

                  <div className="education-detail-item">
                    <small>GPA</small>
                    <strong>{item.score}</strong>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Certifications */}

        <div className="education-group">

          <div className="education-heading">
            <span>02 / PROFESSIONAL LEARNING</span>

            <h3>
              My <span>Certifications</span>
            </h3>
          </div>

          <div className="certification-grid">

            {certifications.map((item, index) => (
              <div
                className="certification-card"
                key={item.id}
                style={{
                  animationDelay: `${index * 180}ms`
                }}
              >

                <div className="certification-icon">
                  {item.icon}
                </div>

                <div className="certification-content">

                  <span className="certification-label">
                    PROFESSIONAL CERTIFICATION
                  </span>

                  <h3>{item.title}</h3>

                  <h4>{item.organization}</h4>

                  <p>{item.description}</p>

                  <span className="certification-year">
                    <span>✓</span> {item.year}
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default Education
