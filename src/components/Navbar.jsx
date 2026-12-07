import { useState, useEffect } from 'react'
import { personalData } from '../data/portfolioData'
import PaletteSwitcher from './PaletteSwitcher'

export default function Navbar({ onReplayIntro, currentPalette, onPaletteChange, onOpenContact }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <nav className="site-nav" aria-label="Main Navigation">
      <div className="nav-brand-group">
        <div
          className="nav-logo cursor-pointer select-none"
          onClick={onReplayIntro}
          title="Click to replay intro animation"
        >
          {personalData.shortName}
        </div>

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
          className="mobile-menu-btn"
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle Menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? 'CLOSE' : 'MENU'}
        </button>

        <ul id="primary-navigation" className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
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
