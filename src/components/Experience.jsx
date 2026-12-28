
import { Briefcase, CalendarDays, MapPin } from 'lucide-react'

function Experience() {
  return (
    <section className="experience-section" id="experience">

      <div className="section-heading">
        <h2>Work <span>Experience</span></h2>
      </div>

      <div className="experience-container">

        <div className="experience-card">

          <div className="experience-icon">
            <Briefcase size={28} />
          </div>

          <div className="experience-details">

            <h3>Data Analytics Intern</h3>

            <h4><i>Axlero Solutions Innovatives</i></h4>

            <div className="experience-meta">
              <span>
                <CalendarDays size={15} />
                3 Months
              </span>

              <span>
                <MapPin size={15} />
                Noida
              </span>
            </div>

            <p>
              Worked on data analytics tasks involving data
              cleaning, analysis, visualization and dashboard
              development using analytical tools. The projects also innvolved
              combining data analytics with web development, thus building some meaningful solutions
              to the real world problems.
            </p>

            <div className="experience-tags">
              <span>SQL</span>
              <span>Python</span>
              <span>Excel</span>
              <span>Power BI</span>
              <span>Flask</span>
              <span>HTML,CSS,JS</span>
              <span>APIs</span>
              <span>Git</span>
              <span>React, NodeJS</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Experience
