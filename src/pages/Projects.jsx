import { projects } from '../data'

function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <p className="sub">Things I have built and am building</p>
      <div className="grid two">
        {projects.map((p) => (
          <div className="panel project" key={p.title}>
            <span className={p.status === 'Completed' ? 'badge done' : 'badge wip'}>
              {p.status}
            </span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <div className="chips">
              {p.tools.map((t) => (
                <span className="chip" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects