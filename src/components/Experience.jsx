
import React from 'react'
import '../css/Experience.css'

const Experience = () => {
    const workSkills = [
        'SQL',
        'Advanced Excel',
        'Power BI',
        'Data Analysis',
        'Reporting'
    ]

    return (
        <section className="experience-section" id="experience">

            <div className="container">

                {/* Section Heading */}
                <div className="section-title" data-aos="fade-up">
                    <p>MY PROFESSIONAL JOURNEY</p>
                    <h2>Work <span>Experience</span></h2>
                </div>

                {/* Timeline Container */}
                <div className="experience-timeline">

                    <div className="experience-item">

                        {/* Left Side: Year */}
                        <div
                            className="experience-date"
                            data-aos="fade-right"
                        >
                            <span>Oct 2025</span>
                            <small>Currently Working</small>
                        </div>

                        {/* Timeline Line */}
                        <div className="experience-line">
                            <div
                                className="experience-dot"
                                data-aos="zoom-in"
                            ></div>
                        </div>

                        {/* Job Details */}
                        <div
                            className="experience-card"
                            data-aos="fade-left"
                        >

                            <span className="experience-label">
                                PROFESSIONAL EXPERIENCE
                            </span>

                            <h3>Data Analyst</h3>

                            <h4>
                                Arriba Inclusive Finance Pvt. Ltd.
                            </h4>

                            <p>
                                Worked in data analytics with a focus on
                                transforming business data into meaningful
                                information for reporting and analysis.
                            </p>

                            <h5>Areas of Work</h5>

                            <div className="experience-skills">

                                {workSkills.map((skill, index) => (
                                    <span
                                        key={skill}
                                        data-aos="fade-up"
                                        data-aos-delay={index * 100}
                                    >
                                        {skill}
                                    </span>
                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Experience
