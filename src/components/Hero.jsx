
import { ArrowRight, Download } from 'lucide-react'
import profileImage from '../assets/amisha.jpg'
import resume from '../assets/Amisha_resume.pdf'
function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}
      <div className="hero-content">

        <p className="hero-intro"></p>

        <h1>
          Hi, I'm <span>Amisha Singh</span>
        </h1>

        <h2><i>
          Web Developer | Ex-Data Analyst Intern
        </i></h2>
        <p className="hero-description"><i>
          I build responsive and interactive web applications
          while combining my frontend development skills with
          a strong foundation in data analytics and problem-solving.
          I have worked on real projects, combining both web development
          and analytical skills.
        </i></p>

        {/* BUTTONS */}
        <div className="hero-buttons">

          <a href="#contact" className="hero-btn-primary">
            Contact Me
            <ArrowRight size={18} />
          </a>

          <a
  href={resume}
  download="Amisha_Singh_Resume.pdf"
  className="hero-btn-outline"
>
  <Download size={18} />
  Download Resume
</a>

        </div>

        {/* STATISTICS */}
        <div className="hero-stats">

          <div className="stat">
            <h3>3+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="stat">
            <h3>8+</h3>
            <p>Technologies</p>
          </div>

          <div className="stat">
            <h3>3</h3>
            <p>Months Experience</p>
          </div>

        </div>

      </div>

      {/* RIGHT IMAGE PLACEHOLDER */}
      <div className="hero-visual">
        <div className="hero-image-shape">
          <img
  src={profileImage}
  alt="Amisha Singh"
  className="profile-photo"
/>
        </div>
      </div>

    </section>
  )
}

export default Hero
