import { Fragment } from 'react'
import SplitText from './common/SplitText'
import { projectsData } from '../data/portfolioData'

function ArchitectureDiagram({ architecture }) {
  return (
    <div className="project-architecture">
      <h3 className="section-title auto-split">
        <SplitText text={architecture.title} />
      </h3>
      <div className="arch-diagram">
        {architecture.nodes.map((node, idx) => {
          if (node.type === 'connector') {
            return (
              <div key={idx} className="connector draw-line" aria-hidden="true">
                {node.symbol}
              </div>
            )
          }
          if (node.type === 'split') {
            return (
              <div key={idx} className="node split draw-node">
                {node.items.map((item, itemIdx) => (
                  <div key={itemIdx}>{item}</div>
                ))}
              </div>
            )
          }
          return (
            <div key={idx} className={`node draw-node ${node.highlight ? 'highlight' : ''}`}>
              {node.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function FlowDiagram({ flowDiagram }) {
  return (
    <div className="project-architecture">
      <h3 className="section-title auto-split">
        <SplitText text={flowDiagram.title} />
      </h3>
      <div className="flow-diagram">
        {flowDiagram.steps.map((step, idx) => (
          <Fragment key={idx}>
            <div className="flow-box draw-node">
              <span className="mono-label">{step.label}</span>
              <p>{step.sub}</p>
            </div>
            {idx < flowDiagram.steps.length - 1 && (
              <div className="flow-arrow draw-line" aria-hidden="true">→</div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}

export default function ProjectShowcase({ onOpenContact }) {
  return (
    <>
      {projectsData.map((project, index) => {
        const isLight = project.theme === 'light'
        const sectionId = index === 0 ? 'work' : project.id
        const diagram = project.architecture ? (
          <ArchitectureDiagram architecture={project.architecture} />
        ) : project.flowDiagram ? (
          <FlowDiagram flowDiagram={project.flowDiagram} />
        ) : null

        const contextBlock = (
          <div className="project-context">
            <h3 className="section-title auto-split">
              <SplitText text="The Problem & Solution" />
            </h3>
            {Array.isArray(project.description) ? (
              project.description.map((para, idx) => (
                <p key={idx} className="reveal-fade">
                  {para}
                </p>
              ))
            ) : (
              <p className="reveal-fade">{project.description}</p>
            )}

            {project.highlights && (
              <div className="project-highlights reveal-fade">
                <h4 className="mono-label accent-text">KEY TAKEAWAYS</h4>
                <ul className="highlights-list">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx}>
                      <span className="bullet-sym" aria-hidden="true">→</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.repoUrl && (
              <div className="project-action-row reveal-fade">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brutalist btn-primary magnetic-link"
                >
                  VIEW REPOSITORY <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            )}

            {!project.repoUrl && project.accessNote && (
              <div className="project-action-row project-private-row reveal-fade">
                <button
                  type="button"
                  onClick={() => onOpenContact?.('resume')}
                  className="btn-brutalist btn-secondary magnetic-link"
                >
                  INQUIRE / REQUEST CV <span aria-hidden="true">✉</span>
                </button>
                <span className="mono-label project-access-note">{project.accessNote}</span>
              </div>
            )}

            {project.metrics && (
              <div className="performance-metrics reveal-scale">
                <h4 className="mono-label">
                  {index === 0 ? 'BENCHMARK (ORIGINAL VS. WEBP)' : 'PERFORMANCE BENCHMARK'}
                </h4>
                {project.metrics.map((metric, idx) => (
                  <div className="metric-row" key={idx}>
                    <span className={metric.accent ? 'accent-text' : ''}>{metric.label}</span>
                    <span className="bar-bg">
                      <span
                        className={`bar-fill anim-bar ${metric.accent ? 'accent-bg' : ''}`}
                        data-width={metric.width}
                      >
                        {metric.value}
                      </span>
                    </span>
                  </div>
                ))}
                {project.metricNote && <p className="metric-note">{project.metricNote}</p>}
              </div>
            )}
          </div>
        )

        return (
          <section
            key={project.id}
            id={sectionId}
            aria-labelledby={`${sectionId}-heading`}
            className={`project-showcase ${isLight ? 'light-block' : 'dark-block'} panel`}
            data-color={project.theme}
          >
            <div className="project-header">
              <span className="mono-label accent-text reveal-fade">{project.caseStudyTag}</span>
              <h2 id={`${sectionId}-heading`} className="display-title auto-split">
                <SplitText text={project.title} />
              </h2>
              {project.tagline && <p className="tagline reveal-fade">{project.tagline}</p>}
              {project.techStack && (
                <div className="project-tags reveal-fade">
                  {project.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className={`project-grid ${isLight ? 'layout-reverse' : ''}`}>
              {isLight ? (
                <>
                  {diagram}
                  {contextBlock}
                </>
              ) : (
                <>
                  {contextBlock}
                  {diagram}
                </>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}
