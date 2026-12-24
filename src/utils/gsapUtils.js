import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

export function bindMagneticLinks() {
  const cleanupFns = []
  if (typeof window === 'undefined' || !window.matchMedia('(hover: hover)').matches) {
    return () => { }
  }

  const elements = document.querySelectorAll('.magnetic-link')
  elements.forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' })

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect()
      xTo((e.clientX - rect.left - rect.width / 2) * 0.25)
      yTo((e.clientY - rect.top - rect.height / 2) * 0.25)
    }

    const handleMouseLeave = () => {
      xTo(0)
      yTo(0)
      gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' })
    }

    btn.addEventListener('mousemove', handleMouseMove)
    btn.addEventListener('mouseleave', handleMouseLeave)

    cleanupFns.push(() => {
      btn.removeEventListener('mousemove', handleMouseMove)
      btn.removeEventListener('mouseleave', handleMouseLeave)
    })
  })

  return () => {
    cleanupFns.forEach((fn) => fn())
  }
}

export function initThemeScrollTriggers() {
  const panels = gsap.utils.toArray('[data-color]')
  panels.forEach((panel) => {
    ScrollTrigger.create({
      trigger: panel,
      start: 'top 55%',
      end: 'bottom 55%',
      onEnter: () => document.body.setAttribute('data-theme', panel.dataset.color),
      onEnterBack: () => document.body.setAttribute('data-theme', panel.dataset.color),
      onRefresh: (self) => {
        if (self.isActive) {
          document.body.setAttribute('data-theme', panel.dataset.color)
        }
      },
    })
  })
}

export function bindOrientationRefresh(onRefresh) {
  if (typeof window === 'undefined') return () => {}

  let timerId = null
  let lastWidth = window.innerWidth
  let lastHeight = window.innerHeight

  const scheduleRefresh = () => {
    if (timerId) window.clearTimeout(timerId)
    timerId = window.setTimeout(() => {
      timerId = null
      lastWidth = window.innerWidth
      lastHeight = window.innerHeight
      onRefresh?.()
      ScrollTrigger.refresh(true)
    }, 180)
  }

  const handleResize = () => {
    const widthChanged = Math.abs(window.innerWidth - lastWidth) > 2
    // Catch fold/unfold height jumps (e.g. cover screen -> unfolded flip display)
    // while still ignoring small mobile URL-bar height shifts.
    const majorHeightJump = Math.abs(window.innerHeight - lastHeight) > 140
    if (widthChanged || majorHeightJump) {
      scheduleRefresh()
    }
  }

  window.addEventListener('orientationchange', scheduleRefresh)
  window.screen?.orientation?.addEventListener?.('change', scheduleRefresh)
  window.addEventListener('resize', handleResize, { passive: true })

  return () => {
    if (timerId) window.clearTimeout(timerId)
    window.removeEventListener('orientationchange', scheduleRefresh)
    window.screen?.orientation?.removeEventListener?.('change', scheduleRefresh)
    window.removeEventListener('resize', handleResize)
  }
}

export function playHeroAnimation(delay = 0.2) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    gsap.to('.hero-text-block .word', { y: '0%', duration: 0.1 })
    gsap.to('.meta-item', { y: 0, opacity: 1, duration: 0.1 })
    return
  }

  gsap.to('.hero-text-block .word', {
    y: '0%',
    duration: 1.2,
    stagger: 0.08,
    ease: 'expo.out',
    delay,
  })

  gsap.to('.meta-item', {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.1,
    delay: delay + 0.35,
    ease: 'power4.out',
  })
}

export function resetHeroToHidden() {
  gsap.set('.hero-text-block .word', { y: '115%' })
  gsap.set('.meta-item', { y: 30, opacity: 0 })
}

export function initScrollAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) return

  gsap.utils.toArray('.auto-split').forEach((title) => {
    const words = title.querySelectorAll('.word')
    if (words.length) {
      gsap.from(words, {
        scrollTrigger: { trigger: title, start: 'top 90%' },
        y: '115%',
        duration: 1,
        stagger: 0.04,
        ease: 'expo.out',
      })
    }
  })

  gsap.utils.toArray('.reveal-fade').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 90%' },
      y: 20,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
  })

  gsap.utils.toArray('.draw-node:not(.skill-card)').forEach((node) => {
    gsap.fromTo(
      node,
      { scale: 0.9, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        transformOrigin: 'center center',
        scrollTrigger: { trigger: node, start: 'top 95%', end: 'top 75%', scrub: 1 },
      },
    )
  })

  const skillCards = gsap.utils.toArray('.skill-card')
  if (skillCards.length) {
    gsap.set(skillCards, {
      y: 24,
      scale: 0.96,
      opacity: 0,
      transformOrigin: 'center center',
    })

    ScrollTrigger.batch(skillCards, {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'expo.out',
          overwrite: 'auto',
          clearProps: 'transform',
        })
      },
    })
  }

  gsap.utils.toArray('.draw-line').forEach((line) => {
    gsap.from(line, {
      scrollTrigger: { trigger: line, start: 'top 90%', end: 'top 70%', scrub: 1 },
      opacity: 0,
      y: -20,
    })
  })

  gsap.utils.toArray('.anim-bar').forEach((bar) => {
    const targetWidth = bar.getAttribute('data-width') || '100%'
    bar.style.width = targetWidth
    gsap.fromTo(
      bar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'expo.out',
        scrollTrigger: { trigger: bar.closest('.performance-metrics'), start: 'top 85%' },
      },
    )
  })

  gsap.fromTo('.contact-links a',
    {
      y: 20,
      opacity: 0
    },
    {
      scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 90%',
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    }
  );
}
