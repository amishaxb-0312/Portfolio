
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          AMISHA<span>.</span>
        </a>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/amishaxb-0312"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="www.linkedin.com/in/amisha-singh-1949042b4"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Amisha Singh. All Rights Reserved.
      </div>
    </footer>
  )
}

export default Footer
