import { useState, useEffect, useRef } from 'react'
import { personalData } from '../data/portfolioData'
import PaletteSwitcher from './PaletteSwitcher'

export default function Navbar({ onReplayIntro, currentPalette, onPaletteChange, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuBtnRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
        menuBtnRef.current?.focus()
      }
    }
    const handleViewportChange = () => {
      if (!mobileMenuOpen) return
      const isCompactLandscape =
        window.innerWidth <= 1024 &&
        window.innerHeight <= 540 &&
        window.innerWidth > window.innerHeight
      if (window.innerWidth > 960 && !isCompactLandscape) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleViewportChange, { passive: true })
    window.addEventListener('orientationchange', handleViewportChange)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleViewportChange)
      window.removeEventListener('orientationchange', handleViewportChange)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <nav className="site-nav" aria-label="Main Navigation">
      <div className="nav-brand-group">
        <button
          type="button"
          className="nav-logo select-none"
          onClick={() => {
            closeMenu()
            onReplayIntro?.()
          }}
          title="Click to replay intro animation"
          aria-label={`${personalData.shortName} — Replay intro animation`}
        >
          {personalData.shortName}
        </button>

        <div className="nav-status desktop-only">
          <span className="status-dot" aria-hidden="true"></span>
          {personalData.status}
        </div>
      </div>

      <div className="nav-right-group">
        {currentPalette && (
          <div className="nav-palette-wrap">
            <PaletteSwitcher
              currentPalette={currentPalette}
              onPaletteChange={onPaletteChange}
            />
          </div>
        )}

        <button
          ref={menuBtnRef}
          className="mobile-menu-btn"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? 'CLOSE' : 'MENU'}
        </button>

        <ul
          id="primary-navigation"
          data-lenis-prevent
          className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}
        >
          <li>
            <a href="#work" className="magnetic-link" onClick={closeMenu}>
              PROJECTS
            </a>
          </li>
          <li>
            <a href="#skills" className="magnetic-link" onClick={closeMenu}>
              SKILLS
            </a>
          </li>
          <li>
            <a href="#index" className="magnetic-link" onClick={closeMenu}>
              REPOSITORIES
            </a>
          </li>
          <li>
            <a href="#profile" className="magnetic-link" onClick={closeMenu}>
              PROFILE
            </a>
          </li>
          <li>
            <button
              type="button"
              className="magnetic-link nav-contact-highlight nav-contact-btn"
              onClick={() => {
                closeMenu()
                onOpenContact?.('hiring')
              }}
            >
              CONTACT
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
