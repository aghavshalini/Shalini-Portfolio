
import './Projects.css'

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="project-container">

        <div className="project-card">
          <h3>Shri Sant Tukaram Classes</h3>
          <p>
            A full-stack educational website with student enquiry
            form, backend API and PostgreSQL database.
          </p>
          <span>HTML | CSS | JavaScript | FastAPI | PostgreSQL</span>

          <a href="https://shri-sant-tukaram-classes-website-1.onrender.com/"
            target="_blank" rel="noopener noreferrer" className="project-link">
            Live Website →
          </a>

          <a href="https://github.com/aghavshalini/Shri-sant-tukaram-classes-WEBSITE"
            target="_blank" rel="noopener noreferrer" className="project-link">
            View on GitHub →
          </a>
        </div>

        <div className="project-card">
          <h3>Simple Banking Backend</h3>
          <p>
            A banking backend application with customer and account
            management using REST APIs and database operations.
          </p>
          <span>Python | FastAPI | SQLAlchemy | SQLite</span>

          <a href="https://github.com/aghavshalini/Simple-Banking-Backend"
            target="_blank" rel="noopener noreferrer" className="project-link">
            View on GitHub →
          </a>
        </div>

        <div className="project-card">
  <h3>Personal Portfolio</h3>
  <p>
    A personal portfolio website to showcase my skills,
    education and development projects.
  </p>
  <span>React | JavaScript | CSS</span>

  <a
    href="https://shalini-portfolio-e24c.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Live Website →
  </a>

  <a
    href="https://github.com/aghavshalini/Shalini-Portfolio"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    View on GitHub →
  </a>
</div>

      </div>
    </section>
  )
}

export default Projects