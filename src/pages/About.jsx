function About() {
  return (
    <section>
      <h1>About Me</h1>
      <p className="sub">A little about who I am</p>
      <div className="panel">
        <p>
          I'm Sonali Shaw, a Master of Computer Applications (MCA) student with a
          strong interest in data analysis. I enjoy finding patterns in data and
          explaining them in a clear way.
        </p>
        <p>
          I'm also learning web development so I can build tools that make data
          easy to understand for everyone.
        </p>
      </div>
      <div className="grid two">
        <div className="panel"><h3>Education</h3><p>Master of Computer Applications (MCA)</p></div>
        <div className="panel"><h3>Goal</h3><p>Grow as a data analyst and build useful data tools</p></div>
      </div>
    </section>
  )
}

export default About