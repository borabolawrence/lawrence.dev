import { useState } from 'react'
import SplitText from './common/SplitText'
import { personalData } from '../data/portfolioData'

const INQUIRY_INTENTS = [
  {
    id: 'resume',
    num: '01',
    tag: 'CV_REQUEST',
    label: 'Request Full Resume',
    sub: 'PDF CV & References',
    subject: 'Resume Request — Lawrence Borabo',
    placeholder: 'Share your role, team, or organization and I will reply with my full CV.',
  },
  {
    id: 'hiring',
    num: '02',
    tag: 'ROLE_INQUIRY',
    label: 'Hiring / Role Inquiry',
    sub: 'Full-Time or Contract',
    subject: 'Role Opportunity — Lawrence Borabo',
    placeholder: 'Tell me about the position, tech stack, and work setup (remote/hybrid/on-site).',
  },
  {
    id: 'walkthrough',
    num: '03',
    tag: 'WALKTHROUGH',
    label: 'Project Walkthrough',
    sub: 'Live Demo & Architecture',
    subject: 'Project Walkthrough Inquiry — Lawrence Borabo',
    placeholder: 'Which project (Invite Me, KWIP plugins, or DAM architecture) would you like to discuss?',
  },
]

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || import.meta.env.PUBLIC_CONTACT_ENDPOINT || ''

export default function ContactSection() {
  const { email, github, linkedin } = personalData.contact
  const [copied, setCopied] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const [intentId, setIntentId] = useState('resume')
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [submitState, setSubmitState] = useState('idle') // idle | sending | sent | mailto | error
  const [statusNote, setStatusNote] = useState('')

  const activeIntent =
    INQUIRY_INTENTS.find((item) => item.id === intentId) || INQUIRY_INTENTS[0]

  const buildInquiryBody = () => {
    const lines = [
      `Inquiry Type: ${activeIntent.label}`,
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
    ]
    if (company.trim()) lines.push(`Company / Organization: ${company.trim()}`)
    lines.push('', message.trim())
    return lines.join('\n')
  }

  const handleCopyEmail = (e) => {
    e.preventDefault()
    if (!email) return
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleCopyFormattedInquiry = () => {
    navigator.clipboard.writeText(
      `Subject: ${activeIntent.subject}\n\n${buildInquiryBody()}`,
    )
    setCopiedMessage(true)
    setTimeout(() => setCopiedMessage(false), 2500)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return

    if (CONTACT_ENDPOINT) {
      setSubmitState('sending')
      setStatusNote('')
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            company: company.trim() || undefined,
            intent: activeIntent.label,
            _subject: activeIntent.subject,
            message: message.trim(),
          }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setSubmitState('sent')
        setStatusNote('Inquiry sent. I typically reply within 24 hours.')
        setName('')
        setSenderEmail('')
        setCompany('')
        setMessage('')
      } catch {
        setSubmitState('error')
        setStatusNote(
          'Direct form delivery failed. Use your mail client or copy the message below.',
        )
      }
      return
    }

    if (email) {
      const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
        activeIntent.subject,
      )}&body=${encodeURIComponent(buildInquiryBody())}`
      window.location.assign(mailtoUrl)
      setSubmitState('mailto')
      setStatusNote(
        'Opened your default mail app with this inquiry. If it did not launch, copy the formatted message or email directly below.',
      )
    }
  }

  return (
    <section id="contact" className="contact-section panel" data-color="accent">
      <div className="contact-content">
        <div className="contact-header-status reveal-fade">
          <span className="mono-label" style={{ opacity: 0.9 }}>
            ● {personalData.status}
            {personalData.workMode ? ` · ${personalData.workMode.toUpperCase()}` : ''}
          </span>
        </div>

        <h2 className="massive-text auto-split">
          <SplitText text={'INITIATE\nCONTACT'} />
        </h2>

        <p className="contact-subtitle reveal-fade">
          Full CV and private project walkthroughs are shared directly upon inquiry. Choose a
          channel below to start the conversation.
        </p>

        <form className="contact-console reveal-fade" onSubmit={handleSubmit}>
          {/* Top Console Chrome */}
          <div className="console-topbar">
            <div className="console-topbar-left">
              <span className="console-dot" aria-hidden="true" />
              <span className="mono-label">DISPATCH CONSOLE // DIRECT INQUIRY</span>
            </div>
            <span className="console-mode-tag mono-label">[{activeIntent.tag}]</span>
          </div>

          {/* Step 1: Select Inquiry Mode */}
          <div className="console-section-label mono-label">
            01 // SELECT INQUIRY PURPOSE
          </div>
          <div className="contact-intent-grid" role="group" aria-label="Inquiry type">
            {INQUIRY_INTENTS.map((item) => {
              const isActive = item.id === intentId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIntentId(item.id)}
                  className={`intent-tile ${isActive ? 'active' : ''}`}
                  aria-pressed={isActive}
                >
                  <div className="intent-tile-top">
                    <span className="intent-num">[{item.num}]</span>
                    <span className="intent-indicator" aria-hidden="true">
                      {isActive ? '● ACTIVE' : 'SELECT'}
                    </span>
                  </div>
                  <span className="intent-title">{item.label}</span>
                  <span className="intent-sub">{item.sub}</span>
                </button>
              )
            })}
          </div>

          {/* Step 2: Sender Details & Message */}
          <div className="console-section-label mono-label">
            02 // TRANSMISSION DETAILS
          </div>
          <div className="contact-form-grid">
            <label className="contact-field">
              <span className="field-label">
                <span>NAME *</span>
                <span className="field-code">REQ</span>
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                autoComplete="name"
              />
            </label>

            <label className="contact-field">
              <span className="field-label">
                <span>EMAIL *</span>
                <span className="field-code">REQ</span>
              </span>
              <input
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="recruiter@company.com"
                autoComplete="email"
              />
            </label>

            <label className="contact-field contact-field-full">
              <span className="field-label">
                <span>COMPANY / ORGANIZATION</span>
                <span className="field-code">OPT</span>
              </span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company or Team Name"
                autoComplete="organization"
              />
            </label>

            <label className="contact-field contact-field-full">
              <span className="field-label">
                <span>MESSAGE *</span>
                <span className="field-code">{activeIntent.tag}</span>
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={activeIntent.placeholder}
              />
            </label>
          </div>

          {/* Bottom Dispatch Bar */}
          <div className="console-footer">
            <div className="console-sla">
              <span className="mono-label">RESPONSE SLA: &lt; 24 HOURS</span>
              <span className="console-sla-sub">
                {CONTACT_ENDPOINT
                  ? 'Direct server transmission enabled'
                  : 'Prepares a pre-filled email dispatch'}
              </span>
            </div>

            <div className="contact-form-actions">
              {(submitState === 'mailto' || submitState === 'error') && (
                <button
                  type="button"
                  onClick={handleCopyFormattedInquiry}
                  className="btn-brutalist btn-console-ghost"
                >
                  {copiedMessage ? '✓ COPIED' : 'COPY MESSAGE'}
                </button>
              )}

              <button
                type="submit"
                disabled={submitState === 'sending'}
                className="btn-brutalist btn-console-accent magnetic-link"
              >
                {submitState === 'sending'
                  ? 'TRANSMITTING...'
                  : CONTACT_ENDPOINT
                    ? `SEND ${activeIntent.label.toUpperCase()} →`
                    : `DISPATCH ${activeIntent.label.toUpperCase()} ✉`}
              </button>
            </div>
          </div>

          {statusNote && (
            <p className="contact-form-status mono-label" role="status">
              {submitState === 'sent' ? '✓ ' : '→ '}
              {statusNote}
            </p>
          )}
        </form>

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
                {copied ? '✓ COPIED' : 'COPY EMAIL'}
              </button>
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
                LinkedIn <span className="hover-arrow">↗</span>
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-underline magnetic-link"
              >
                GitHub Profile <span className="hover-arrow">↗</span>
              </a>
            )}
          </div>
        </div>

        <div className="contact-footer reveal-fade">
          <span className="mono-label">
            © {personalData.year} {personalData.name} — ALL RIGHTS RESERVED
          </span>
          <span className="mono-label">
            {personalData.location} ({personalData.coordinates})
          </span>
        </div>
      </div>
    </section>
  )
}
