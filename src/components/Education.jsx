import Reveal from './Reveal.jsx'
import { education, softSkills, languagesSpoken } from '../data/portfolioData.js'

export default function Education() {
  return (
    <section id="education" className="section-alt">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-tag">Education</div>
          <h2>Background</h2>
        </Reveal>

        <Reveal className="timeline">
          {education.map((item) => (
            <div className="tl-item" key={item.title}>
              <div className="tl-dot" />
              <div className="tl-date">{item.date}</div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="beyond">
          <div className="beyond-col">
            <h3>Beyond Code</h3>
            <div className="pill-row">
              {softSkills.map((skill) => (
                <span className="pill" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="beyond-col">
            <h3>Languages Spoken</h3>
            <div className="pill-row">
              {languagesSpoken.map((lang) => (
                <span className="pill" key={lang}>
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
