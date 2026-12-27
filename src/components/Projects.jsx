
import { ArrowUpRight } from 'lucide-react'

import supplyImage from '../assets/supplyprescript.png'
import bankImage from '../assets/bankchurn.png'
import blinkitImage from '../assets/blinkit.png'

function Projects() {
  const projects = [
    {
      number: '01',
      title: 'SupplyPrescript',
      category: 'AI / Machine Learning',
      image: supplyImage,
      description:
        'An AI-powered supply chain analytics application that predicts shipment delays using machine learning and provides data-driven operational recommendations.',
      technologies: ['Python', 'FastAPI', 'React', 'XGBoost', 'Pandas'],
      link: 'https://github.com/amishaxb-0312/Supply_Prescript',
    },
    {
      number: '02',
      title: 'Bank Customer Churn Analysis',
      category: 'Data Analytics',
      image: bankImage,
      description:
        'An end-to-end customer churn analysis project using SQL, Python, Excel and Power BI to explore customer behaviour, financial patterns and churn trends.',
      technologies: ['SQL', 'Python', 'Excel', 'Power BI'],
      link: 'https://github.com/amishaxb-0312/Bank_customer_churn_Analysis_project',
    },
    {
      number: '03',
      title: 'Blinkit Sales Dashboard',
      category: 'Business Intelligence',
      image: blinkitImage,
      description:
        'An interactive Power BI dashboard analyzing 8,500+ grocery sales records to uncover sales performance, outlet trends, product categories and customer ratings.',
      technologies: ['Power BI', 'Excel', 'DAX', 'Power Query'],
      link: 'https://github.com/amishaxb-0312/Blinkit-Sales-Dashboard',
    },
  ]

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-top">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View Project <ArrowUpRight size={18} />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
