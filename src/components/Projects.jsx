import Reveal from './Reveal.jsx'
import { projects } from '../data/portfolioData.js'

export default function Projects() {
  return (
    <section id="projects" className="section-alt">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-tag">Projects</div>
          <h2>What I've built</h2>
          <p>
            Two full projects, each touching every layer of the stack — from interface design to
            database structure.
          </p>
        </Reveal>

        {projects.map((project) => (
          <Reveal className="project-card" key={project.id}>
            <div className="project-top">
              <div>
                <div className="project-kicker">{project.kicker}</div>
                <h3>{project.title}</h3>
              </div>
            </div>
            <div className="badges">
              {project.badges.map((badge) => (
                <span className={`badge ${badge.layer}`} key={badge.label}>
                  {badge.label}
                </span>
              ))}
            </div>
            <ul>
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="project-github"
>
  View Source Code
</a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
