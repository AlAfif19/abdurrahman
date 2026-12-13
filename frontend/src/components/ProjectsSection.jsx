import { ExternalLink } from 'lucide-react'
import SectionShell from './SectionShell'

export default function ProjectsSection({ projects }) {
  return (
    <SectionShell id="projects" eyebrow="(02) Project terpilih" title="Project IT">
      <div className="project-bento">
        {projects.map((project, index) => {
          const href = project.link ?? project.github
          const linkLabel = project.linkLabel ?? (href ? 'GitHub' : null)
          const topLabel = project.label ?? linkLabel ?? 'Studi QA'

          const content = (
            <>
              <div className="project-card-topline">
                <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{topLabel}</span>
                {href ? <ExternalLink size={16} aria-hidden="true" /> : null}
              </div>
              {project.image ? (
                <div className="project-thumb">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : null}
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="badge-list">
                {project.tags.map((tag) => (
                  <span className="badge" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )

          return href ? (
            <a
              className="project-card project-card-link"
              data-featured={project.featured}
              href={href}
              key={project.title}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} di ${linkLabel}`}
            >
              {content}
            </a>
          ) : (
            <article className="project-card" key={project.title}>
              {content}
            </article>
          )
        })}
      </div>
    </SectionShell>
  )
}
