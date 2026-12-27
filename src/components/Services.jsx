
import {
  Code2,
  Palette,
  BarChart3,
  Database,
  Monitor,
  Lightbulb
} from 'lucide-react'

function Services() {
  const services = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'Building responsive and interactive websites using modern frontend technologies.'
    },
    {
      icon: Palette,
      title: 'Web Design',
      description: 'Creating clean, user-friendly and visually appealing web interfaces.'
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Transforming raw data into meaningful insights through analysis and visualization.'
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Working with structured data using SQL, Python and data processing tools.'
    },
    {
      icon: Monitor,
      title: 'Dashboard Development',
      description: 'Developing interactive dashboards to monitor performance and business metrics.'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Applying analytical thinking and DSA concepts to solve technical problems.'
    }
  ]

  return (
    <section className="services-section" id="services">

      <div className="section-heading">
        <p>WHAT I DO</p>
        <h2>My <span>Services</span></h2>
      </div>

      <div className="services-grid">
        {services.map((service, index) => {
          const Icon = service.icon

          return (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <Icon size={30} />
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>
          )
        })}
      </div>

    </section>
  )
}

export default Services
