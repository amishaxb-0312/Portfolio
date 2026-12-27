
import React from 'react'

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        AMISHA<span>.</span>
      </div>

      <div className="nav-links">
        <a href="#services">Services</a>
        <a href="#about">About Me</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#testimonials">Testimonials</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Let's Talk
      </a>

    </nav>
  )
}

export default Navbar
