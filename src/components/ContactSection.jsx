import { useState } from 'react'
import SplitText from './common/SplitText'
import { personalData } from '../data/portfolioData'

export default function ContactSection({ onOpenContact }) {
  const { email, github, linkedin } = personalData.contact
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = (e) => {
    e.preventDefault()
    if (!email) return
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="contact-section panel"
      data-color="accent"
    >
      <div className="contact-content">
        <div className="contact-header-status reveal-fade">
          <span className="mono-label" style={{ opacity: 0.9 }}>
            <span aria-hidden="true">● </span>
            {personalData.status}
            {personalData.workMode ? ` · ${personalData.workMode.toUpperCase()}` : ''}
          </span>
        </div>

        <h2 id="contact-heading" className="massive-text auto-split">
          <SplitText text={'INITIATE\nCONTACT'} />
        </h2>

        <p className="contact-subtitle reveal-fade">
          Interested in working together or reviewing my resume? Launch the direct message composer
          and I will get back to you within 24 hours.
        </p>

        <div className="contact-modal-launchpad reveal-fade">
          <button
            type="button"
            onClick={() => onOpenContact?.('hiring')}
            className="btn-brutalist contact-launch-primary magnetic-link"
          >
            <span>OPEN CONTACT FORM</span>
            <span className="btn-dispatch-arrow" aria-hidden="true">
              ↗
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenContact?.('resume')}
            className="btn-brutalist contact-launch-secondary magnetic-link"
          >
            <span>REQUEST FULL RESUME</span>
            <span aria-hidden="true">✉</span>
          </button>
        </div>

        <div className="contact-links reveal-fade">
          {email && (
            <div className="email-action-group">
              <a href={`mailto:${email}`} className="hover-underline magnetic-link primary-email-link">
                {email}
              </a>
              <button
                type="button"
                className="btn-copy-email magnetic-link"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <span aria-hidden="true">✓ </span>COPIED
                  </>
                ) : (
                  'COPY EMAIL'
                )}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          )}

          <div className="contact-social-row">
            {linkedin && (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-underline magnetic-link"
              >
                LinkedIn <span className="hover-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-underline magnetic-link"
              >
                GitHub Profile <span className="hover-arrow" aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>

        <footer className="contact-footer reveal-fade">
          <span className="mono-label">
            © {personalData.year} {personalData.name} — ALL RIGHTS RESERVED
          </span>
          <span className="mono-label">
            {personalData.location} ({personalData.coordinates})
          </span>
        </footer>
      </div>
    </section>
  )
}
