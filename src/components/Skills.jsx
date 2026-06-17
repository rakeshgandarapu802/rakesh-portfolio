import Reveal from './Reveal.jsx'
import { skillGroups } from '../data/portfolioData.js'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-tag">Skills</div>
          <h2>Everything I work with</h2>
        </Reveal>

        <Reveal className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="pill-row">
                {group.pills.map((pill) => (
                  <span className="pill" key={pill}>
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
