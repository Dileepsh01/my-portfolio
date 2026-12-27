
import React from 'react'
import '../css/Home.css'
import profileImage from '../assets/profile.png'

const Home = () => {
    return (
        <section className="home-section" id="home">

            <div className="container home-container">

                {/* Left Content */}
                <div className="home-content">

                    <p className="home-intro">
                        HELLO, I'M
                    </p>

                    <h1>
                        Dileep Kumar
                        <span className="home-name"> Shah</span>
                    </h1>

                    <h2>
                        Data Analyst <span>&</span> Full Stack Developer
                    </h2>

                    <p className="home-description">
                        I transform complex data into meaningful business
                        insights and build modern web applications that
                        solve real-world problems.
                    </p>

                    {/* Action Buttons */}
                    <div className="home-buttons">

                        <a href="#projects" className="btn-primary">
                            View My Projects <span>↗</span>
                        </a>

                        <a
                            href="/Dileep_Kumar_Shah_Data_Analyst_Resume.pdf"
                            className="btn-outline"
                            download="Dileep_Kumar_Shah_Data_Analyst_Resume.pdf"
                        >
                            Data Analyst CV ↓
                        </a>

                        <a
                            href="/Dileep_Kumar_Shah_Full_Stack_Developer_Resume.pdf"
                            className="btn-outline"
                            download="Dileep_Kumar_Shah_Full_Stack_Developer_Resume.pdf"
                        >
                            Full Stack CV ↓
                        </a>

                    </div>

                    {/* Technology Tags */}
                    <div className="home-tech">

                        <span>SQL</span>
                        <span>POWER BI</span>
                        <span>REACT</span>
                        <span>NODE.JS</span>
                        <span>PYTHON</span>

                    </div>

                </div>

                {/* Right Profile Image */}
                <div className="home-image">

                    <div className="profile-frame">

                        <img
                            src={profileImage}
                            alt="Dileep Kumar Shah"
                            className="profile-image"
                        />

                    </div>

                    <div className="floating-card">
                        <span>✦</span>
                        Data & Development
                    </div>

                </div>

            </div>

        </section>
    )
}

export default Home
