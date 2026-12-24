import { useState, useEffect, useRef, useCallback } from 'react'
import SplitText from './common/SplitText'
import { personalData } from '../data/portfolioData'

const FEATURED_REPO_ORDER = ['KWIP-Image', 'KWIP-Animation']

function curateRepositories(list) {
  const clean = list.filter(
    (repo) =>
      !repo.fork &&
      !repo.archived &&
      repo.name.toLowerCase() !== personalData.contact.githubUsername.toLowerCase(),
  )

  return clean
    .sort((a, b) => {
      const aFeaturedIdx = FEATURED_REPO_ORDER.indexOf(a.name)
      const bFeaturedIdx = FEATURED_REPO_ORDER.indexOf(b.name)
      if (aFeaturedIdx !== -1 || bFeaturedIdx !== -1) {
        if (aFeaturedIdx === -1) return 1
        if (bFeaturedIdx === -1) return -1
        return aFeaturedIdx - bFeaturedIdx
      }
      return (b.stargazers_count || 0) - (a.stargazers_count || 0)
    })
    .slice(0, 6)
}

export default function RepoIndex({ onReposLoaded }) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const sectionRef = useRef(null)

  const fetchRepos = useCallback(async () => {
    setLoading(true)
    setError(false)

    const cacheKey = `gh_repos_${personalData.contact.githubUsername}`
    try {
      const cached = sessionStorage.getItem(cacheKey)
      if (cached) {
        const { data, timestamp } = JSON.parse(cached)
        if (Array.isArray(data) && Date.now() - timestamp < 10 * 60 * 1000) {
          setRepos(data)
          if (onReposLoaded && data.length > 0) onReposLoaded(data)
          setLoading(false)
          return
        }
      }
    } catch {
      // ignore storage errors
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)

    try {
      const response = await fetch(
        `https://api.github.com/users/${personalData.contact.githubUsername}/repos?sort=updated&per_page=15`,
        { signal: controller.signal },
      )
      clearTimeout(timeoutId)
      if (!response.ok) throw new Error(`Status: ${response.status}`)
      const rawData = await response.json()
      const data = Array.isArray(rawData) ? curateRepositories(rawData) : []
      if (data.length > 0) {
        setRepos(data)
        if (onReposLoaded) onReposLoaded(data)
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ data, timestamp: Date.now() }))
        } catch {
          // ignore storage quota errors
        }
      } else {
        setRepos([])
      }
    } catch (err) {
      console.warn('GitHub fetch failed:', err)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [onReposLoaded])

  useEffect(() => {
    if (!sectionRef.current) return

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchRepos()
            observer.disconnect()
          }
        },
        { rootMargin: '200px' },
      )
      observer.observe(sectionRef.current)
      return () => observer.disconnect()
    } else {
      queueMicrotask(() => {
        fetchRepos()
      })
    }
  }, [fetchRepos])

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-labelledby="index-heading"
      className="github-index panel"
      data-color="light"
    >
      <div className="section-header">
        <h2 id="index-heading" className="display-title auto-split">
          <SplitText text="Repository Index" />
        </h2>
        <p className="reveal-fade">Live data sourced from the open-source workspace.</p>
      </div>

      <div
        className="repo-grid"
        id="github-container"
        aria-live="polite"
        aria-busy={loading}
      >
        {loading && (
          <div
            id="gh-loader"
            style={{
              gridColumn: '1 / -1',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
            }}
          >
            Fetching live repositories...
          </div>
        )}

        {error && (
          <div
            id="gh-loader"
            style={{
              gridColumn: '1 / -1',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
            }}
          >
            <span>Unable to load live repositories.</span>{' '}
            <button
              id="gh-retry"
              className="tech-link cursor-pointer ml-2"
              type="button"
              onClick={fetchRepos}
              style={{ background: 'transparent', border: 'none' }}
            >
              RETRY <span aria-hidden="true">↻</span>
            </button>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="repo-card fallback-card reveal-scale">
            <div className="repo-top">
              <h3 className="repo-name">KWIP-Image</h3>
              <span className="repo-lang mono-label">PHP</span>
            </div>
            <p className="repo-desc">
              WordPress image optimization plugin focused on converting and delivering optimized
              WebP images.
            </p>
            <a
              href="https://github.com/borabolawrence/KWIP-Image"
              className="tech-link magnetic-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              INSPECT SOURCE <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}

        {!loading &&
          !error &&
          repos.map((repo) => (
            <article key={repo.id} className="repo-card">
              <div className="repo-top">
                <h3 className="repo-name">{repo.name}</h3>
                <div className="repo-meta-badges">
                  {repo.stargazers_count > 0 && (
                    <span className="repo-lang mono-label">
                      <span aria-hidden="true">★ </span>
                      <span className="sr-only">Stars: </span>
                      {repo.stargazers_count}
                    </span>
                  )}
                  <span className="repo-lang mono-label">{repo.language || 'CODE'}</span>
                </div>
              </div>
              <p className="repo-desc">
                {repo.description || 'Active engineering repository on GitHub.'}
              </p>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="tech-link magnetic-link"
              >
                INSPECT SOURCE <span aria-hidden="true">↗</span>
                <span className="sr-only"> for {repo.name} (opens in a new tab)</span>
              </a>
            </article>
          ))}
      </div>

      <div className="repo-footer-action reveal-fade">
        <a
          href={personalData.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-brutalist btn-secondary magnetic-link"
        >
          VIEW FULL GITHUB ARCHIVE <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
