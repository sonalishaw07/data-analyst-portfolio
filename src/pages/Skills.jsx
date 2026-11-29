import { skillGroups } from '../data'

function Skills() {
  return (
    <section>
      <h1>Skills</h1>
      <p className="sub">What I work with</p>
      <div className="grid three">
        {skillGroups.map((g) => (
          <div className="panel" key={g.group}>
            <h3>{g.group}</h3>
            <div className="chips">
              {g.items.map((item) => (
                <span className="chip" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills