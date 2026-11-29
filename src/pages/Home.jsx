import { Link } from 'react-router-dom'
import { projects, skillGroups } from '../data'

function Home() {
  const skillCount = skillGroups.reduce((n, g) => n + g.items.length, 0)
  return (
    <section>
      <p className="eyebrow">MCA Student · Data Analyst</p>
      <h1 className="big">
        Hi, I'm <span>Sonali Shaw</span>
      </h1>
      <p className="lead">
        I like turning raw numbers into simple, useful insights. Right now I'm
        learning data analysis and building projects to grow my skills.
      </p>
      <div className="btn-row">
        <Link to="/projects" className="btn">View Projects</Link>
        <Link to="/contact" className="btn ghost">Contact Me</Link>
      </div>
      <div className="stats">
        <div><strong>{projects.length}</strong><span>Projects</span></div>
        <div><strong>{skillCount}</strong><span>Skills</span></div>
        <div><strong>MCA</strong><span>Pursuing</span></div>
      </div>
    </section>
  )
}

export default Home