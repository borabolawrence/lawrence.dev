import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

import IntroLoader from './components/IntroLoader'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProjectShowcase from './components/ProjectShowcase'
import SkillsSection from './components/SkillsSection'
import RepoIndex from './components/RepoIndex'
import ProfileSection from './components/ProfileSection'
import ContactSection from './components/ContactSection'
import ContactModal from './components/ContactModal'

import { checkShouldPlayIntro } from './utils/introUtils'
import { initSmoothScroll, getLenis } from './utils/smoothScroll'
import { getSavedPalette, applyPaletteToDOM } from './data/paletteData'
import {
  bindMagneticLinks,
  bindOrientationRefresh,
  initThemeScrollTriggers,
  playHeroAnimation,
  resetHeroToHidden,
  initScrollAnimations,
} from './utils/gsapUtils'

export default function App() {
  const [shouldRunIntro, setShouldRunIntro] = useState(() => checkShouldPlayIntro())
  const [currentPalette, setCurrentPalette] = useState(() => getSavedPalette())
  const [repoCount, setRepoCount] = useState(0)
  const [contactModal, setContactModal] = useState({ isOpen: false, intent: 'resume' })
  const containerRef = useRef(null)

  const openContactModal = useCallback((intent = 'resume') => {
    setContactModal({ isOpen: true, intent })
  }, [])

  const closeContactModal = useCallback(() => {
    setContactModal((prev) => ({ ...prev, isOpen: false }))
  }, [])

  // Ensure saved palette is applied to DOM on initial render
  useEffect(() => {
    applyPaletteToDOM(currentPalette)
  }, [currentPalette])

  // Initialize Lenis smooth easing scroll
  useEffect(() => {
    const cleanupScroll = initSmoothScroll()
    const cleanupOrientation = bindOrientationRefresh(() => {
      getLenis()?.resize()
    })
    return () => {
      cleanupOrientation()
      cleanupScroll()
    }
  }, [])

  // Pause Lenis background scroll while intro overlay is open
  useEffect(() => {
    const lenis = getLenis()
    if (!lenis) return
    if (shouldRunIntro) {
      lenis.stop()
    } else if (!contactModal.isOpen) {
      lenis.start()
    }
  }, [shouldRunIntro, contactModal.isOpen])

  const handleIntroComplete = (palette) => {
    sessionStorage.setItem('portfolio_intro_seen', 'true')
    if (palette) {
      setCurrentPalette(palette)
      applyPaletteToDOM(palette)
    }
    setShouldRunIntro(false)
    playHeroAnimation(0.2)
  }

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    resetHeroToHidden()
    setShouldRunIntro(true)
  }

  const handleReposLoaded = useCallback((repos) => {
    setRepoCount(repos.length)
  }, [])

  useEffect(() => {
    if (repoCount > 0) {
      const ctx = gsap.context(() => {
        gsap.from('.repo-card:not(.fallback-card)', {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.1,
          onComplete: () => ScrollTrigger.refresh()
        })
      }, containerRef)

      return () => ctx.revert()
    }
  }, [repoCount])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cleanupMagnetic = bindMagneticLinks()
      initThemeScrollTriggers()
      initScrollAnimations()

      if (!shouldRunIntro) {
        playHeroAnimation(0.2)
      }

      ScrollTrigger.refresh()

      let active = true
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (active) ScrollTrigger.refresh()
        })
      }

      return () => {
        active = false
        cleanupMagnetic()
      }
    }, containerRef)

    return () => {
      ctx.revert()
      document.body.setAttribute('data-theme', 'light')
    }
  }, [shouldRunIntro])

  const isBackgroundInert = shouldRunIntro || contactModal.isOpen

  return (
    <div ref={containerRef}>
      {!isBackgroundInert && (
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
      )}
      {shouldRunIntro && <IntroLoader onComplete={handleIntroComplete} />}
      <div inert={isBackgroundInert || undefined} aria-hidden={isBackgroundInert || undefined}>
        <Navbar
          onReplayIntro={handleReplayIntro}
          currentPalette={currentPalette}
          onPaletteChange={setCurrentPalette}
          onOpenContact={openContactModal}
        />
        <main id="main-content" tabIndex={-1}>
          <HeroSection onOpenContact={openContactModal} />
          <ProjectShowcase onOpenContact={openContactModal} />
          <SkillsSection />
          <RepoIndex onReposLoaded={handleReposLoaded} />
          <ProfileSection onOpenContact={openContactModal} />
          <ContactSection onOpenContact={openContactModal} />
        </main>
      </div>
      <ContactModal
        isOpen={contactModal.isOpen}
        initialIntent={contactModal.intent}
        onClose={closeContactModal}
      />
    </div>
  )
}