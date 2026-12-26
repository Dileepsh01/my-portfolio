
import React from 'react'
import '../css/Projects.css'

const analyticsProjects = [
  {
    id: 1,
    title: 'Madhav Store Sales Dashboard',
    category: 'Power BI Dashboard',
    description:
      'An interactive sales dashboard designed to analyze revenue, profit, quantity, customer behavior and regional sales performance through meaningful business insights.',
    technologies: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    status: 'Completed',
    type: 'Analytics',
    icon: '📊',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 2,
    title: 'Super Store Sales Dashboard',
    category: 'Business Intelligence',
    description:
      'A business intelligence dashboard for monitoring sales trends, profit margins, shipping performance and product category performance.',
    technologies: ['Power BI', 'DAX', 'Excel', 'Data Modeling'],
    status: 'Completed',
    type: 'Analytics',
    icon: '📈',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 3,
    title: 'Bank Loan Analysis',
    category: 'Financial Analytics',
    description:
      'A financial analytics project focused on loan applications, approval trends, funded amounts and repayment performance.',
    technologies: ['Power BI', 'SQL', 'DAX'],
    status: 'Planned',
    type: 'Analytics',
    icon: '🏦',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 4,
    title: 'HR Analytics Dashboard',
    category: 'Human Resource Analytics',
    description:
      'An HR analytics dashboard to explore employee attrition, workforce distribution, job satisfaction and employee-related performance metrics.',
    technologies: ['Power BI', 'Power Query', 'DAX'],
    status: 'Completed',
    type: 'Analytics',
    icon: '👥',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 5,
    title: 'Financial Performance Dashboard',
    category: 'Financial Analysis',
    description:
      'A financial reporting dashboard focused on revenue, expenses, profitability and key performance indicators for business monitoring.',
    technologies: ['Power BI', 'Excel', 'DAX'],
    status: 'Completed',
    type: 'Analytics',
    icon: '💰',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 6,
    title: 'E-commerce Sales Analysis',
    category: 'E-commerce Analytics',
    description:
      'An e-commerce analytics project to understand online sales performance, product trends, customer behavior and order patterns.',
    technologies: ['Power BI', 'SQL', 'Excel'],
    status: 'Completed',
    type: 'Analytics',
    icon: '🛒',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
]

const developmentProjects = [
  {
    id: 7,
    title: 'Personal Portfolio Website',
    category: 'Frontend Development',
    description:
      'A responsive personal portfolio website showcasing professional experience, technical skills, projects and contact information.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    status: 'Completed',
    type: 'Development',
    icon: '💻',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 8,
    title: 'Corporate Business Website',
    category: 'Full Stack Development',
    description:
      'A corporate business website featuring public pages, registration forms, backend APIs, MySQL database integration and an admin dashboard.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
    status: 'In Progress',
    type: 'Development',
    icon: '🏢',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 9,
    title: 'CRUD Management Application',
    category: 'Full Stack Practice',
    description:
      'A management application demonstrating Create, Read, Update and Delete operations with form validation and database integration.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
    status: 'Completed',
    type: 'Development',
    icon: '⚙️',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 10,
    title: 'Job Portal & Recruitment System',
    category: 'Full Stack Web Application',
    description:
      'A recruitment platform planned to help candidates explore job opportunities and recruiters manage job postings and applications.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
    status: 'Planned',
    type: 'Development',
    icon: '💼',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 11,
    title: 'E-Commerce Management Platform',
    category: 'Full Stack Web Application',
    description:
      'An e-commerce management application covering product management, shopping cart, customer accounts, orders and administration.',
    technologies: ['React', 'Node.js', 'Express', 'MySQL'],
    status: 'Completed',
    type: 'Development',
    icon: '🛍️',
    image: '',
    githubUrl: '',
    liveDemoUrl: '',
  },
]

const ProjectCard = ({ project, index }) => {
  const statusClass = project.status.toLowerCase().replace(/\s+/g, '-')

  return (
    <article
      className="project-card"
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      {/* Project Preview */}
      <div className="project-image">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div className="project-image-placeholder">
            <div className="project-icon">{project.icon}</div>
            <span className="preview-label">PROJECT PREVIEW</span>
          </div>
        )}
      </div>

      {/* Project Information */}
      <div className="project-card-content">
        <div className="project-card-top">
          <span className="project-category">{project.category}</span>

          <span className={`project-status ${statusClass}`}>
            {project.status}
          </span>
        </div>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="project-tech">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        {/* Project Links */}
        {(project.githubUrl || project.liveDemoUrl) && (
          <div className="project-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn github-btn"
              >
                GitHub <span>↗</span>
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn demo-btn"
              >
                Live Demo <span>↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <div className="container">

        {/* Section Heading */}
        <div className="section-title">
          <p>MY RECENT WORK</p>
          <h2>
            My <span>Projects</span>
          </h2>
          <p className="projects-subtitle">
            A collection of my work in Data Analytics and Full Stack Development.
          </p>
        </div>

        {/* Analytics Projects */}
        <div className="project-group">
          <div className="project-group-heading">
            <div>
              <span>01 / DATA & INSIGHTS</span>
              <h3>
                Data <span>Analytics Projects</span>
              </h3>
            </div>

            <p>{analyticsProjects.length} Projects</p>
          </div>

          <div className="projects-grid">
            {analyticsProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Development Projects */}
        <div className="project-group">
          <div className="project-group-heading">
            <div>
              <span>02 / WEB & APPLICATIONS</span>
              <h3>
                Full Stack <span>Development Projects</span>
              </h3>
            </div>

            <p>{developmentProjects.length} Projects</p>
          </div>

          <div className="projects-grid">
            {developmentProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + analyticsProjects.length}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default Projects
