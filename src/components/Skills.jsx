
import {
  Code2,
  Globe,
  BarChart3,
  Wrench,
  Brain
} from 'lucide-react'

function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Programming',
      skills: ['C','C++', 'Python', 'Java', 'JavaScript']
    },
    {
      icon: Globe,
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'React']
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      skills: ['SQL', 'Excel', 'Power BI']
    },
    {
      icon: Wrench,
      title: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code']
    },
    {
      icon: Brain,
      title: 'Core Concepts',
      skills: ['DSA', 'OOPs', 'DBMS']
    }
  ]

  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>Skills & <span>Technologies</span></h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category, index) => {
          const Icon = category.icon

          return (
            <div className="skill-card" key={index}>

              <div className="skill-card-heading">
                <Icon size={25} />
                <h3>{category.title}</h3>
              </div>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          )
        })}
      </div>

    </section>
  )
}

export default Skills
