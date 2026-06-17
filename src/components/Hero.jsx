import Pipeline from './Pipeline.jsx'
import { profile } from '../data/portfolioData.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-grid" />
      <div className="wrap">
        <div className="eyebrow">{profile.role}</div>
        <h1>{profile.name}</h1>
        <p className="lead">{profile.lead}</p>

        <div className="hero-cta">
          <a className="btn btn-primary" href="#projects">
            See my projects
          </a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
            Email me
          </a>
        </div>

        <Pipeline />

        <div className="quickfacts" style={{ marginTop: '48px' }}>
          {profile.quickFacts.map((fact, i) => (
            <span key={fact}>
              {fact}
              {i < profile.quickFacts.length - 1 && <span className="sep" />}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
