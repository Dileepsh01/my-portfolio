
import React from 'react'
import '../css/Footer.css'
import logo from '../assets/dileep-logo.png'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { name: 'Home', link: '#home' },
        { name: 'About', link: '#about' },
        { name: 'Skills', link: '#skills' },
        { name: 'Experience', link: '#experience' },
        { name: 'Projects', link: '#projects' },
        { name: 'Education', link: '#education' },
        { name: 'Contact', link: '#contact' },
    ]

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }

    return (
        <footer className="footer-section">
            <div className="container">

                <div className="footer-container">

                    {/* Branding */}
                    <div className="footer-brand">

                        <a href="#home" className="footer-logo">
                            <img
                                src={logo}
                                alt="Dileep Personal Logo"
                            />
                        </a>

                        <p>
                            Data Analyst & Full Stack Developer passionate
                            about transforming data into meaningful insights
                            and building modern web applications.
                        </p>

                        {/* Social Links */}
                        <div className="footer-socials">

                            <a
                                href="https://www.linkedin.com/in/deelip-shah-a3902b458/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Data Analyst LinkedIn"
                            >
                                in
                            </a>

                            <a
                                href="https://www.linkedin.com/in/dileep-shah-184bb0267/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Full Stack Developer LinkedIn"
                            >
                                in
                            </a>

                            <a
                                href="https://github.com/Dileepsh01/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                GH
                            </a>

                            <a
                                href="mailto:dileepshah0207@gmail.com"
                                aria-label="Email"
                            >
                                @
                            </a>

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-links">

                        <h3>Quick Links</h3>

                        {quickLinks.map((item) => (
                            <a
                                key={item.name}
                                href={item.link}
                            >
                                {item.name}
                            </a>
                        ))}

                    </div>

                    {/* Connect */}
                    <div className="footer-connect">

                        <h3>Let's Connect</h3>

                        <p>
                            Have a project or opportunity in mind?
                            Let's work together.
                        </p>

                        <a href="mailto:dileepshah0207@gmail.com">
                            Email Me <span>↗</span>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/deelip-shah-a3902b458/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Data Analyst LinkedIn <span>↗</span>
                        </a>

                        <a
                            href="https://www.linkedin.com/in/dileep-shah-184bb0267/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Developer LinkedIn <span>↗</span>
                        </a>

                        <a
                            href="https://github.com/Dileepsh01/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub <span>↗</span>
                        </a>

                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="footer-bottom">

                    <p>
                        © {currentYear} Dileep Kumar Shah.
                        All Rights Reserved.
                    </p>

                    <button
                        className="back-to-top"
                        onClick={scrollToTop}
                        aria-label="Back to top"
                    >
                        Back to Top ↑
                    </button>

                </div>

            </div>
        </footer>
    )
}

export default Footer
