import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { SectionLabel } from '../components/ui/SectionLabel'
import { caseStudies } from '../data/caseStudies'
import { usePointerGlow } from '../hooks/usePointerGlow'
import { useReveal } from '../hooks/useReveal'
import { cn } from '../lib/cn'
import { stagger } from '../lib/reveal'
import type { CaseStudy } from '../types/content'

function CaseStudyEntry({ study, index }: { study: CaseStudy; index: number }) {
  const glow = usePointerGlow<HTMLDivElement>()
  const [active, setActive] = useState(0)
  const position = String(index + 1).padStart(2, '0')
  const total = String(caseStudies.length).padStart(2, '0')
  const image = study.images[active] ?? study.images[0]

  return (
    <article className="case" data-reveal>
      <div className="case-visual">
        <div className="case-media">
          <div className="media media-hoverable spotlight" {...glow}>
            <img
              key={image.src}
              className="case-image"
              src={image.src}
              alt={image.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
          <p className="project-index">
            <span>{position}</span>
            <span aria-hidden="true">/</span>
            <span>{total}</span>
          </p>
          {study.imageNote && <p className="image-note">{study.imageNote}</p>}
          {study.logo && (
            <span className="case-logo">
              <img src={study.logo} alt={study.logoAlt ?? `${study.title} logo`} />
            </span>
          )}
        </div>

        {study.images.length > 1 && (
          <ul className="case-thumbs" aria-label={`${study.title} photographs`}>
            {study.images.map((item, imageIndex) => (
              <li key={item.src}>
                <button
                  type="button"
                  className={cn('case-thumb', imageIndex === active && 'is-active')}
                  aria-pressed={imageIndex === active}
                  aria-label={`Show photo ${imageIndex + 1} of ${study.images.length}`}
                  onClick={() => setActive(imageIndex)}
                >
                  <img src={item.src} alt="" loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="case-body">
        <header className="case-head">
          <p className="project-category">{study.category}</p>
          <h3 className="project-title">{study.title}</h3>
          <p className="case-context mono">{study.context}</p>
        </header>

        <dl className="case-fields">
          {study.fields.map((field) => (
            <div
              key={field.label}
              className={cn(
                'case-field',
                field.wide && 'case-field-wide',
                field.highlight && 'case-field-outcome',
              )}
            >
              <dt className="mono">{field.label}</dt>
              <dd>{field.value}</dd>
            </div>
          ))}
        </dl>

        <div className="case-tech">
          <p className="mono case-tech-label">{study.tagsLabel ?? 'Technology'}</p>
          <ul>
            {study.technology.map((item, techIndex) => (
              <li key={item} className="mono" data-reveal style={stagger(techIndex)}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {study.imageSourceUrl && (
          <a
            className="link-quiet case-source"
            href={study.imageSourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Image source: {study.imageSourceName}
            <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  )
}

export function CaseStudies() {
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <Container>
        <div ref={revealRef}>
          <header className="section-head" data-reveal>
            <div>
              <SectionLabel>Case studies / 03</SectionLabel>
              <h2 className="section-title" id="work-title">
                Problems, and what was actually done about them.
              </h2>
            </div>
            <p className="lead">
              Client work, from industrial sites to the interfaces that run them — with
              real site photography where projects have been handed over.
            </p>
          </header>

          {/* Stated plainly so the write-ups are never mistaken for signed-off,
              measured results. */}
          <p className="case-disclosure glass" data-reveal>
            <span className="mono">Note</span>
            Write-ups are drafted from project scope and are pending client sign-off. No
            performance figures, revenue claims, or testimonials are presented. Images
            marked “Editorial reference” are credited stand-ins until project captures are
            supplied.
          </p>

          <div className="case-list">
            {caseStudies.map((study, index) => (
              <CaseStudyEntry key={study.id} study={study} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
