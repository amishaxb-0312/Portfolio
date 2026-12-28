
import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'

function Contact() {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    subject: '',
    message: '',
  })

  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus('')

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formData,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setStatus('Message sent successfully!')
      setFormData({
        from_name: '',
        from_email: '',
        subject: '',
        message: '',
      })
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('Unable to send message. Please try again.')
    } finally {
      setSending(false)
    }
  }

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
            href="https://www.linkedin.com/in/amisha-singh-1949042b4/"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="social-label">in</span>
            <span>LinkedIn</span>
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            value={formData.from_name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            value={formData.from_email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={sending}>
            {sending ? 'Sending...' : 'Send Message'}
            <Send size={17} />
          </button>

          {status && <p className="form-status">{status}</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact
