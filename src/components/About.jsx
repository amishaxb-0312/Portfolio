
import { ArrowRight } from 'lucide-react'
import profileImage from '../assets/amisha.jpg'
function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-image">
        <img
  src={profileImage}
  alt="Amisha Singh"
  className="about-profile-photo"
/>
      </div>

      <div className="about-content">

        <p className="about-label">ABOUT ME</p>

        <h2>
          Get to Know <span>Me Better</span>
        </h2>

        <h3>
          Web Developer | Ex-Data Analyst Intern
        </h3>

        <p>
          I'm a Final year Computer Science and Engineering student
          passionate about building responsive web experiences
          and solving real-world problems through technology. I have 
          skills in web development and data analysis, including knowledge about
          AI and machine learning algorithms. I am passionate about coding and have solved 300+
          questions on leetcode.
        </p>

        <p>
          With experience in frontend development and data
          analytics, I enjoy combining creativity, technical
          skills and analytical thinking to build meaningful
          digital solutions.
        </p>

        <a href="#contact" className="about-button">
          Let's Talk <ArrowRight size={17} />
        </a>

      </div>

    </section>
  )
}

export default About
