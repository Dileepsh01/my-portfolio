
import React, { useState, useEffect } from 'react'
import '../css/Navbar.css'
import logo from '../assets/dileep-logo.png'


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Education', id: 'education' },
    { name: 'Contact', id: 'contact' }
  ]

  const closeMenu = () => {
    setMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks
        .map((link) => document.getElementById(link.id))
        .filter(Boolean)

      let currentSection = 'home'

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
          currentSection = section.id
        }
      })

      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="navbar">
      <div className="container navbar-container">

        {/* Logo */}
       <a href="#home" className="navbar-logo" onClick={closeMenu}>
  <img src={logo} alt="Dileep Logo" />
</a>

        {/* Navigation Links */}
        <nav
            id="main-navigation"
  className={`nav-menu ${menuOpen ? 'active' : ''}`}
  aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                activeSection === link.id ? 'active-link' : ''
              }
              aria-current={
                activeSection === link.id ? 'location' : undefined
              }
              onClick={closeMenu}
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            className="mobile-contact-btn"
            onClick={closeMenu}
          >
            Let's Talk ↗
          </a>
        </nav>

        {/* Contact Button */}
        <a
          href="#contact"
          className="navbar-btn"
          onClick={closeMenu}
        >
          Let's Talk <span>↗</span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>
    </header>
  )
}

export default Navbar
