import SplitText from './common/SplitText'
import { personalData, experienceData } from '../data/portfolioData'

export default function ProfileSection({ onOpenContact }) {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="profile-section panel dark-block"
      data-color="dark"
    >
      <div className="profile-grid">
        <div className="profile-sticky">
          <h2 id="profile-heading" className="display-title auto-split">
            <SplitText text="Profile" />
          </h2>
          {personalData.bio.map((paragraph, idx) => (
            <p key={idx} className={idx === 0 ? 'lead reveal-fade' : 'reveal-fade'}>
              {paragraph}
            </p>
          ))}

          {personalData.education && (
            <div className="education reveal-fade" style={{ marginTop: '3rem' }}>
              <h3 className="mono-label accent-text">EDUCATION &amp; CREDENTIALS</h3>
              <p>
                {personalData.education.degree}
                {personalData.education.period && ` (${personalData.education.period})`}
                <br />
                {personalData.education.institution}
              </p>
              {personalData.education.certification && (
                <p style={{ marginTop: '0.75rem' }}>
                  {personalData.education.certification}
                </p>
              )}
            </div>
          )}

          {personalData.resumePolicy && (
            <div className="profile-cv-callout reveal-fade">
              <span className="mono-label accent-text">CV / RESUME</span>
              <p>{personalData.resumePolicy}</p>
              <button
                type="button"
                onClick={() => onOpenContact?.('resume')}
                className="btn-brutalist btn-secondary magnetic-link"
              >
                REQUEST RESUME <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}
        </div>

        <div className="experience-list">
          {experienceData.map((item, idx) => (
            <div key={idx} className="exp-item draw-border">
              <div className="exp-meta reveal-fade">
                <span className="mono-label accent-text">{item.period}</span>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <div className="exp-details reveal-fade">
                <p>{item.description}</p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="highlights-list exp-highlights">
                    {item.highlights.map((highlight, hIdx) => (
                      <li key={hIdx}>
                        <span className="bullet-sym" aria-hidden="true">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.stack && item.stack.length > 0 && (
                  <div className="project-tags exp-tags">
                    {item.stack.map((tech, tIdx) => (
                      <span key={tIdx} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
