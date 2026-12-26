
import React from 'react'
import '../css/Skills.css'

const skillCategories = [
  {
    id: 1,
    title: 'Data Analytics',
    subtitle: 'Turning raw data into business insights',
    icon: '▥',
    skills: [
      { name: 'SQL', level: 'Advanced', width: 85 },
      { name: 'Power BI', level: 'Advanced', width: 85 },
      { name: 'Advanced Excel', level: 'Advanced', width: 85 },
      { name: 'DAX', level: 'Intermediate', width: 65 },
      { name: 'Power Query', level: 'Intermediate', width: 65 },
      { name: 'Python', level: 'Intermediate', width: 65 },
      { name: 'NumPy', level: 'Intermediate', width: 65 }
    ]
  },
  {
    id: 2,
    title: 'Frontend Development',
    subtitle: 'Building responsive user interfaces',
    icon: '◈',
    skills: [
      { name: 'HTML5', level: 'Advanced', width: 85 },
      { name: 'CSS3', level: 'Advanced', width: 85 },
      { name: 'JavaScript', level: 'Advanced', width: 85 },
      { name: 'React.js', level: 'Advanced', width: 85 }
    ]
  },
  {
    id: 3,
    title: 'Backend Development',
    subtitle: 'Creating APIs and server-side applications',
    icon: '⌘',
    skills: [
      { name: 'Node.js', level: 'Intermediate', width: 65 },
      { name: 'Express.js', level: 'Intermediate', width: 65 },
      { name: 'REST APIs', level: 'Intermediate', width: 65 }
    ]
  },
  {
    id: 4,
    title: 'Database & Tools',
    subtitle: 'Managing data and development workflows',
    icon: '▤',
    skills: [
      { name: 'MySQL', level: 'Advanced', width: 85 },
      { name: 'MongoDB', level: 'Intermediate', width: 65 },
      { name: 'PostgreSQL', level: 'Advanced', width: 85 },
      { name: 'Git & GitHub', level: 'Intermediate', width: 65 },
      { name: 'VS Code', level: 'Advanced', width: 85 }
    ]
  }
]

const Skills = () => {
  return (
    <section className="skills-section" id="skills">

      <div className="container">

        <div className="section-title" data-aos="fade-up">
          <p>WHAT I WORK WITH</p>
          <h2>Technical <span>Skills</span></h2>
          <div className="skills-description">
            Technologies and tools I use to build solutions
            and solve business problems.
          </div>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (
            <div
              className="skill-card"
              key={category.id}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >

              <div className="skill-card-heading">

                <div className="skill-icon">
                  {category.icon}
                </div>

                <div>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>

              </div>

              <div className="skill-tags">

                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>

                    <div className="skill-info">
                      <span>{skill.name}</span>
                      <small>{skill.level}</small>
                    </div>

                    <div className="skill-progress">
                      <div
                        className="skill-progress-fill"
                        style={{ '--skill-width': `${skill.width}%` }}
                      ></div>
                    </div>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Skills
