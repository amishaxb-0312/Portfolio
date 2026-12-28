
import { Mail, Send } from 'lucide-react'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Let's Work <span>Together</span></h2>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's connect!</h3>
          <p>
            I'm open to discussing new opportunities,
            collaborations and interesting projects.
          </p>

          <a href="mailto:amishaxb@gmail.com" className="contact-item">
            <Mail size={22} />
            <span>amishaxb@gmail.com</span>
          </a>

          <a
            href="https://github.com/amishaxb-0312"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="social-label">GH</span>
            <span>GitHub</span>
          </a>

          <a
            href="www.linkedin.com/in/amisha-singh-1949042b4"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="social-label">in</span>
            <span>LinkedIn</span>
          </a>
        </div>

        <form
          className="contact-form"
          onSubmit={(e) => e.preventDefault()}
        >
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows={5} />

          <button type="submit">
            Send Message <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
