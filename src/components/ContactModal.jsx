import { useState, useEffect, useRef, useCallback } from 'react'
import { createPortal } from 'react-dom'
import gsap from 'gsap'
import { personalData } from '../data/portfolioData'
import { getLenis } from '../utils/smoothScroll'

const INQUIRY_INTENTS = [
  {
    id: 'resume',
    label: 'Request Full Resume',
    helper: 'I share my full CV, and references directly upon request.',
    subject: 'Resume Request — Lawrence Borabo',
    placeholder:
      'Hi Lawrence, I would like to request your resume. (Feel free to mention a role.)',
    cta: 'Request Resume',
  },
  {
    id: 'hiring',
    label: 'Hiring / Role Inquiry',
    helper: 'Open to remote, hybrid, or on-site web developer opportunities.',
    subject: 'Role Opportunity — Lawrence Borabo',
    placeholder: 'Share a bit about the role, team, or project timeline...',
    cta: 'Send Inquiry',
  },
]

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_ENDPOINT || import.meta.env.PUBLIC_CONTACT_ENDPOINT || ''

export default function ContactModal({ isOpen, initialIntent = 'resume', onClose }) {
  const { email } = personalData.contact
  const [shouldRender, setShouldRender] = useState(isOpen)
  const [prevOpen, setPrevOpen] = useState(isOpen)
  const [intentId, setIntentId] = useState(initialIntent)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [submitState, setSubmitState] = useState('idle') // idle | sending | sent | mailto | error
  const [statusNote, setStatusNote] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMessage, setCopiedMessage] = useState(false)

  const backdropRef = useRef(null)
  const shellRef = useRef(null)
  const rippleRef = useRef(null)
  const pointerGlowRef = useRef(null)
  const helperRef = useRef(null)
  const nameInputRef = useRef(null)
  const successReturnBtnRef = useRef(null)
  const previousFocusRef = useRef(null)
  const activeTlRef = useRef(null)
  const isClosingRef = useRef(false)
  const rafPointerRef = useRef(null)

  const activeIntent =
    INQUIRY_INTENTS.find((item) => item.id === intentId) || INQUIRY_INTENTS[0]
  const activeIndex = INQUIRY_INTENTS.findIndex((item) => item.id === intentId)

  // Sync intent and mount state synchronously when modal opens
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen)
    if (isOpen) {
      setIntentId(initialIntent || 'resume')
      setShouldRender(true)
    }
  }

  const finishClose = useCallback(() => {
    setShouldRender(false)
    isClosingRef.current = false
    document.body.style.overflow = ''
    getLenis()?.start()
    if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [])

  const triggerClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true
    if (onClose) onClose()
  }, [onClose])

  // Entrance & Exit Motion Graphics Choreography
  useEffect(() => {
    if (!shouldRender) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (isOpen) {
      isClosingRef.current = false
      previousFocusRef.current = document.activeElement
      document.body.style.overflow = 'hidden'
      getLenis()?.stop()

      if (activeTlRef.current) activeTlRef.current.kill()

      const backdrop = backdropRef.current
      const shell = shellRef.current
      const ripple = rippleRef.current

      if (!backdrop || !shell) return

      if (prefersReducedMotion) {
        gsap.set(backdrop, { opacity: 1 })
        gsap.set(shell, { opacity: 1, scaleX: 1, scaleY: 1, y: 0 })
        if (ripple) gsap.set(ripple, { opacity: 0 })
        gsap.set('.modal-anim-word', { y: '0%' })
        gsap.set('.modal-anim-stagger', { opacity: 1, y: 0 })
        nameInputRef.current?.focus({ preventScroll: true })
        return
      }

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            nameInputRef.current?.focus({ preventScroll: true })
          },
        })
        activeTlRef.current = tl

        // Stage 0: Water droplet poised above center + hidden content
        gsap.set(backdrop, { opacity: 0 })
        gsap.set(shell, {
          opacity: 0,
          y: -64,
          scaleX: 0.16,
          scaleY: 0.24,
          force3D: true,
          transformOrigin: 'center center',
        })
        if (ripple) {
          gsap.set(ripple, {
            opacity: 0,
            scale: 0.2,
            force3D: true,
            transformOrigin: 'center center',
          })
        }
        gsap.set('.modal-anim-word', { y: '115%', force3D: true })
        gsap.set('.modal-anim-stagger', { opacity: 0, y: 10, force3D: true })

        // Stage 1: Backdrop scrim + droplet falls & impacts surface
        tl.to(backdrop, {
          opacity: 1,
          duration: 0.28,
          ease: 'power2.out',
        })
          .to(
            shell,
            {
              opacity: 1,
              y: 6,
              scaleX: 0.24,
              scaleY: 0.17,
              duration: 0.16,
              ease: 'power2.in',
              force3D: true,
            },
            0.02,
          )
          // Stage 2: Impact ripple + elastic liquid expansion
          .to(
            shell,
            {
              y: -3,
              scaleX: 1.022,
              scaleY: 0.98,
              duration: 0.26,
              ease: 'power3.out',
              force3D: true,
            },
            0.18,
          )
          .to(
            shell,
            {
              y: 0,
              scaleX: 1,
              scaleY: 1,
              duration: 0.24,
              ease: 'sine.out',
              force3D: true,
            },
            0.44,
          )

        if (ripple) {
          tl.fromTo(
            ripple,
            { opacity: 0.85, scale: 0.18 },
            {
              opacity: 0,
              scale: 1.65,
              duration: 0.56,
              ease: 'power2.out',
              force3D: true,
            },
            0.16,
          )
        }

        // Stage 3: Typography & form fields ripple into view
        tl.to(
          '.modal-anim-word',
          {
            y: '0%',
            duration: 0.48,
            stagger: 0.045,
            ease: 'expo.out',
            force3D: true,
          },
          0.26,
        ).to(
          '.modal-anim-stagger',
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.026,
            ease: 'power3.out',
            force3D: true,
          },
          0.28,
        )
      }, backdropRef)

      return () => ctx.revert()
    }
  }, [shouldRender, isOpen])

  // Trigger exit animation when isOpen turns false while still mounted
  useEffect(() => {
    if (!isOpen && shouldRender) {
      isClosingRef.current = true
      if (activeTlRef.current) activeTlRef.current.kill()

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const backdrop = backdropRef.current
      const shell = shellRef.current
      const ripple = rippleRef.current

      if (prefersReducedMotion || !backdrop || !shell) {
        finishClose()
        return
      }

      const exitTl = gsap.timeline({ onComplete: finishClose })
      activeTlRef.current = exitTl

      // Gather liquid glass back into a droplet & lift away
      exitTl
        .to(
          '.modal-anim-stagger, .modal-anim-word',
          {
            opacity: 0,
            duration: 0.12,
            ease: 'power2.in',
          },
          0,
        )
        .to(
          shell,
          {
            scaleX: 1.03,
            scaleY: 0.92,
            y: 4,
            duration: 0.09,
            ease: 'power1.out',
            force3D: true,
          },
          0.02,
        )
        .to(
          shell,
          {
            scaleX: 0.16,
            scaleY: 0.24,
            y: -48,
            opacity: 0,
            duration: 0.24,
            ease: 'power3.in',
            force3D: true,
          },
          0.11,
        )
        .to(
          backdrop,
          {
            opacity: 0,
            duration: 0.24,
            ease: 'power2.in',
          },
          0.14,
        )

      if (ripple) {
        exitTl.fromTo(
          ripple,
          { opacity: 0.55, scale: 0.9 },
          {
            opacity: 0,
            scale: 0.2,
            duration: 0.24,
            ease: 'power2.in',
            force3D: true,
          },
          0.1,
        )
      }
    }
  }, [isOpen, shouldRender, finishClose])

  // Safety cleanup if unmounted unexpectedly
  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
      getLenis()?.start()
      if (rafPointerRef.current) cancelAnimationFrame(rafPointerRef.current)
    }
  }, [])

  // Move focus to the return button when the form transitions to sent state
  useEffect(() => {
    if (submitState === 'sent' && isOpen) {
      queueMicrotask(() => successReturnBtnRef.current?.focus({ preventScroll: true }))
    }
  }, [submitState, isOpen])

  // Escape key & Tab focus trap inside dialog
  useEffect(() => {
    if (!shouldRender || !isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        triggerClose()
        return
      }

      if (e.key === 'Tab' && shellRef.current) {
        const focusable = shellRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shouldRender, isOpen, triggerClose])

  const handlePointerMove = (e) => {
    if (
      !shellRef.current ||
      !pointerGlowRef.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover)').matches
    ) {
      return
    }
    const clientX = e.clientX
    const clientY = e.clientY
    if (rafPointerRef.current) cancelAnimationFrame(rafPointerRef.current)
    rafPointerRef.current = requestAnimationFrame(() => {
      if (!shellRef.current || !pointerGlowRef.current) return
      const rect = shellRef.current.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      pointerGlowRef.current.style.transform = `translate3d(${(x - 190).toFixed(1)}px, ${(y - 190).toFixed(1)}px, 0)`
      pointerGlowRef.current.style.opacity = '1'
    })
  }

  const handlePointerLeave = () => {
    if (pointerGlowRef.current) {
      pointerGlowRef.current.style.opacity = '0'
    }
  }

  const handleIntentChange = (nextId) => {
    if (nextId === intentId) return
    setIntentId(nextId)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReducedMotion && helperRef.current) {
      gsap.fromTo(
        helperRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' },
      )
    }
  }

  const buildInquiryBody = () => {
    const lines = [
      `Inquiry: ${activeIntent.label}`,
      `Name: ${name.trim()}`,
      `Email: ${senderEmail.trim()}`,
    ]
    if (company.trim()) lines.push(`Company: ${company.trim()}`)
    lines.push('', message.trim())
    return lines.join('\n')
  }

  const handleCopyEmail = () => {
    if (!email) return
    navigator.clipboard?.writeText(email).catch(() => {})
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const handleCopyFormattedInquiry = () => {
    navigator.clipboard
      ?.writeText(`Subject: ${activeIntent.subject}\n\n${buildInquiryBody()}`)
      .catch(() => {})
    setCopiedMessage(true)
    setTimeout(() => setCopiedMessage(false), 2400)
  }

  const handleResetSuccess = () => {
    setSubmitState('idle')
    setStatusNote('')
    setName('')
    setSenderEmail('')
    setCompany('')
    setMessage('')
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
        setStatusNote('Message transmitted! I typically reply within 24 hours.')
        setName('')
        setSenderEmail('')
        setCompany('')
        setMessage('')
      } catch {
        setSubmitState('error')
        setStatusNote(
          'Unable to send directly right now. Please use your mail app or copy the message below.',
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
        'Your email app should open with your message ready. If not, copy the message or email directly below.',
      )
    }
  }

  if (!shouldRender || typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={backdropRef}
      className="contact-modal-backdrop"
      data-lenis-prevent
      onMouseDown={(e) => {
        if (e.target === backdropRef.current) triggerClose()
      }}
    >
      {/* Concentric Liquid Ripple Ring on Droplet Impact */}
      <div ref={rippleRef} className="liquid-drop-ripple" aria-hidden="true" />

      <div
        ref={shellRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        aria-describedby="contact-modal-desc"
        className="contact-modal-shell"
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
      >
        {/* Subtle Palette-Tinted Ambient Depth */}
        <div className="liquid-glass-blobs" aria-hidden="true">
          <span className="liquid-blob liquid-blob-1" />
          <span className="liquid-blob liquid-blob-2" />
        </div>

        {/* Soft Pointer-Reactive Theme Warmth */}
        <div ref={pointerGlowRef} className="liquid-pointer-glow" aria-hidden="true" />

        <div className="contact-modal-inner">
          {/* Top Bar */}
          <div className="contact-modal-topbar modal-anim-stagger">
            <div className="modal-channel-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>DIRECT CHANNEL</span>
              <span className="pill-divider" aria-hidden="true">·</span>
              <span className="pill-muted">24H REPLY</span>
            </div>

            <button
              type="button"
              className="contact-modal-close"
              onClick={triggerClose}
              aria-label="Close contact modal"
            >
              <span className="close-kbd">ESC</span>
              <span className="close-glyph" aria-hidden="true">
                ×
              </span>
            </button>
          </div>

          {/* Masked Motion-Graphics Title */}
          <div className="contact-modal-heading">
            <h2 id="contact-modal-title" className="modal-display-title">
              <span className="mask-wrap">
                <span className="modal-anim-word">INITIATE</span>
              </span>{' '}
              <span className="mask-wrap">
                <span className="modal-anim-word modal-accent-word">CONTACT</span>
              </span>
            </h2>
            <p id="contact-modal-desc" className="modal-subtitle modal-anim-stagger">
              Send a message or request my full CV — replies typically within 24 hours.
            </p>
          </div>

          {/* Form or Sent Success State */}
          {submitState === 'sent' ? (
            <div className="modal-success-state modal-anim-stagger" role="status" aria-live="polite">
              <div className="modal-success-orb" aria-hidden="true">
                <span>✓</span>
              </div>
              <h3>Transmission Received</h3>
              <p>{statusNote}</p>
              <div className="modal-success-actions">
                <button
                  type="button"
                  onClick={handleResetSuccess}
                  className="liquid-btn-ghost"
                >
                  Send Another Message
                </button>
                <button
                  ref={successReturnBtnRef}
                  type="button"
                  onClick={triggerClose}
                  className="liquid-btn-primary"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          ) : (
            <form className="contact-modal-form" onSubmit={handleSubmit}>
              {/* Fluid Sliding Segmented Control */}
              <div className="modal-anim-stagger">
                <div className="liquid-segment" role="group" aria-label="Inquiry type">
                  <span
                    className="liquid-segment-thumb"
                    aria-hidden="true"
                    style={{
                      transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
                    }}
                  />
                  {INQUIRY_INTENTS.map((item) => {
                    const isActive = item.id === intentId
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleIntentChange(item.id)}
                        className={`liquid-segment-btn ${isActive ? 'active' : ''}`}
                        aria-pressed={isActive}
                      >
                        {item.label}
                      </button>
                    )
                  })}
                </div>

                <p ref={helperRef} className="modal-helper-text">
                  {activeIntent.helper}
                </p>
              </div>

              {/* Fields */}
              <div className="modal-fields-stack">
                <div className="contact-row-2 modal-anim-stagger">
                  <label className="liquid-input-group">
                    <span>Your Name *</span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      autoComplete="name"
                    />
                  </label>

                  <label className="liquid-input-group">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="jane@company.com"
                      autoComplete="email"
                    />
                  </label>
                </div>

                <label className="liquid-input-group modal-anim-stagger">
                  <span>Company or Role (Optional)</span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Corp — Web Developer Role"
                    autoComplete="organization"
                  />
                </label>

                <label className="liquid-input-group modal-anim-stagger">
                  <span>Message *</span>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={activeIntent.placeholder}
                  />
                </label>
              </div>

              {/* Status feedback (mailto or error) */}
              {statusNote && (
                <p className="modal-status-banner modal-anim-stagger" role="status">
                  {statusNote}
                </p>
              )}

              {/* Footer Actions */}
              <div className="modal-form-footer modal-anim-stagger">
                <div className="modal-direct-email">
                  {email && (
                    <>
                      <a href={`mailto:${email}`} className="hover-underline">
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="modal-copy-chip"
                        aria-label="Copy email address"
                      >
                        {copiedEmail ? '✓ COPIED' : 'COPY'}
                      </button>
                      <span className="sr-only" role="status" aria-live="polite">
                        {copiedEmail ? 'Email address copied to clipboard.' : ''}
                      </span>
                    </>
                  )}
                </div>

                <div className="modal-submit-group">
                  {(submitState === 'mailto' || submitState === 'error') && (
                    <button
                      type="button"
                      onClick={handleCopyFormattedInquiry}
                      className="liquid-btn-ghost"
                    >
                      {copiedMessage ? '✓ Copied' : 'Copy Message'}
                    </button>
                  )}
                  <span className="sr-only" role="status" aria-live="polite">
                    {copiedMessage ? 'Formatted inquiry copied to clipboard.' : ''}
                  </span>

                  <button
                    type="submit"
                    disabled={submitState === 'sending'}
                    className="liquid-btn-primary"
                  >
                    <span>{submitState === 'sending' ? 'Transmitting...' : activeIntent.cta}</span>
                    <span className="btn-dispatch-arrow" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
