import Reveal from './Reveal.jsx'
import { profile } from '../data/portfolioData.js'

const icons = {
  mail: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5EEAD4" strokeWidth="2">
      <path d="M3 6h18v12H3z" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FB923C" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.81.31 1.61.57 2.39a2 2 0 0 1-.45 2.11L8.09 9.09a16 16 0 0 0 6 6l.87-1.14a2 2 0 0 1 2.11-.45c.78.26 1.58.45 2.39.57A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  pin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E9EDF6" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="section-tag">Contact</div>
          <h2>Let's build something</h2>
          <p>
            Looking for an entry-level full stack developer who can pick up a feature and carry
            it from interface to database. Happy to talk.
          </p>
        </Reveal>

        <Reveal className="contact-grid">
          <a className="contact-card" href={`mailto:${profile.email}`}>
            <div className="contact-icon">{icons.mail}</div>
            <div>
              <div className="contact-label">EMAIL</div>
              <div className="contact-value">{profile.email}</div>
            </div>
          </a>

          <a className="contact-card" href={`tel:${profile.phone}`}>
            <div className="contact-icon">{icons.phone}</div>
            <div>
              <div className="contact-label">PHONE</div>
              <div className="contact-value">{profile.phoneDisplay}</div>
            </div>
          </a>

          <a
            className="contact-card"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-icon">{icons.linkedin}</div>
            <div>
              <div className="contact-label">LINKEDIN</div>
              <div className="contact-value">{profile.linkedinDisplay}</div>
            </div>
          </a>

          <div className="contact-card" style={{ cursor: 'default' }}>
            <div className="contact-icon">{icons.pin}</div>
            <div>
              <div className="contact-label">LOCATION</div>
              <div className="contact-value">{profile.location}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
