import './Skills.css'

function Skills() {
  return (
    <section id="skills">
      <h2>My Skills & Interests</h2>

      <h3 className="skill-heading">Technical Skills</h3>
      <div className="skills-container">
        <div>HTML</div>
        <div>CSS</div>
        <div>JavaScript</div>
        <div>React</div>
        <div>Python</div>
        <div>FastAPI</div>
        <div>PostgreSQL</div>
        <div>SQLite</div>
      </div>

      <h3 className="skill-heading">Currently Learning & Exploring</h3>
      <div className="skills-container">
        <div>Generative AI</div>
        <div>Machine Learning</div>
        <div>Advanced Python</div>
      </div>
    </section>
  )
}

export default Skills