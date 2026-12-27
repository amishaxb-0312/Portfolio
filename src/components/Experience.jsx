
import { Briefcase, CalendarDays, MapPin } from 'lucide-react'

function Experience() {
  return (
    <section className="experience-section" id="experience">

      <div className="section-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h2>Work <span>Experience</span></h2>
      </div>

      <div className="experience-container">

        <div className="experience-card">

          <div className="experience-icon">
            <Briefcase size={28} />
          </div>

          <div className="experience-details">

            <h3>Data Analytics Intern</h3>

            <h4>[Company Name]</h4>

            <div className="experience-meta">
              <span>
                <CalendarDays size={15} />
                3 Months
              </span>

              <span>
                <MapPin size={15} />
                [Location]
              </span>
            </div>

            <p>
              Worked on data analytics tasks involving data
              cleaning, analysis, visualization and dashboard
              development using analytical tools.
            </p>

            <div className="experience-tags">
              <span>SQL</span>
              <span>Python</span>
              <span>Excel</span>
              <span>Power BI</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Experience
