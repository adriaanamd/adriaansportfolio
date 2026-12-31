import { useEffect, useRef, useState } from "react"

import { createPortal } from "react-dom"

import type {
  CaseStudyCredit,
  CaseStudyProject,
  ProjectAccent,
} from "../data/projects/types"

import {
  accentGradientMap,
  accentPillMap,
  browserBar,
  browserBarDot,
  buttonPrimaryCompact,
  buttonSecondaryCompact,
  caseCloseButton,
  eyebrowBase,
  liveDemoDot,
  projectCaseBadge,
  projectVisualTrigger,
  tagList,
  tagPill,
} from "../styles/ui"

import ArrowIcon from "./ArrowIcon"

import CodebaseLinks from "./CodebaseLinks"

import ExternalIcon from "./ExternalIcon"

import ImageLightbox, { type LightboxImage } from "./ImageLightbox"

const takeawayAccentMap: Record<ProjectAccent, string> = {
  wine: "bg-wine-soft text-wine",

  sage: "bg-sage-soft text-sage-dark",

  sand: "bg-sand-soft text-[#6e4924]",
}

function CreditName({ credit }: { credit: CaseStudyCredit }) {
  if (credit.url) {
    return (
      <a
        href={credit.url}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-[5px] font-semibold text-wine underline decoration-[rgba(122,38,56,0.35)] decoration-[1px] underline-offset-[3px] transition-colors duration-180 ease-out hover:text-wine-dark hover:decoration-wine-dark"
      >
        {credit.name}
        <ExternalIcon />
      </a>
    )
  }

  return <strong className="font-semibold">{credit.name}</strong>
}

export default function CaseStudyDrawer({
  project,

  allProjects,

  onSelectProject,

  onClose,
}: {
  project: CaseStudyProject | null

  allProjects: CaseStudyProject[]

  onSelectProject: (slug: string) => void

  onClose: () => void
}) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  const wasOpenRef = useRef(false)

  const [copied, setCopied] = useState(false)

  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)

  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const html = document.documentElement

    const body = document.body

    const scrollY = window.scrollY

    const prevHtmlOverflowY = html.style.overflowY

    const prevBodyPaddingRight = body.style.paddingRight

    const scrollbarWidth = window.innerWidth - html.clientWidth

    html.style.overflowY = "hidden"

    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    closeButtonRef.current?.focus({ preventScroll: true })

    return () => {
      html.style.overflowY = prevHtmlOverflowY

      body.style.paddingRight = prevBodyPaddingRight

      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: "instant" })
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!project) {
      wasOpenRef.current = false

      return
    }

    if (scrollContainerRef.current) {
      if (wasOpenRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" })
      } else {
        scrollContainerRef.current.scrollTop = 0
      }
    }

    wasOpenRef.current = true

    setCopied(false)

    setLightboxImage(null)
  }, [project])

  if (!project || typeof document === "undefined") {
    return null
  }

  const { caseStudy } = project

  const isFeatured = "link" in project

  const liveDemoUrl = isFeatured ? project.liveDemo : project.liveUrl

  const liveDemoLabel = project.liveLabel

  const liveStatusNote = project.liveStatusNote

  const paperStatusNote = project.paperStatusNote

  const projectUrl = isFeatured ? project.link : project.repoUrl

  const projectLinkLabel = isFeatured ? project.linkLabel : project.repoLabel

  const currentIndex = allProjects.findIndex(
    (item) => item.slug === project.slug,
  )

  const effectiveIndex = currentIndex >= 0 ? currentIndex : 0

  const prevProject =
    allProjects.length > 1
      ? effectiveIndex > 0
        ? allProjects[effectiveIndex - 1]
        : allProjects[allProjects.length - 1]
      : null

  const nextProject =
    allProjects.length > 1
      ? effectiveIndex < allProjects.length - 1
        ? allProjects[effectiveIndex + 1]
        : allProjects[0]
      : null

  const handleCopyLink = async () => {
    try {
      const shareUrl = new URL(window.location.href)

      shareUrl.searchParams.set("case", project.slug)

      await navigator.clipboard.writeText(shareUrl.toString())

      setCopied(true)

      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex animate-[case-backdrop-in_220ms_ease_forwards] items-stretch justify-end overscroll-contain bg-[rgba(41,41,37,0.42)] p-[16px] backdrop-blur-[10px] max-mobile:items-end max-mobile:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <aside className="flex h-[calc(100vh-32px)] max-h-[calc(100vh-32px)] w-full max-w-[820px] animate-[case-drawer-in_320ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col overflow-hidden rounded-[30px] border border-[rgba(255,255,255,0.92)] bg-paper bg-[radial-gradient(circle_at_12%_8%,rgba(229,234,220,0.48),transparent_28%),radial-gradient(circle_at_88%_22%,rgba(241,225,226,0.42),transparent_26%)] shadow-[0_32px_90px_rgba(41,28,22,0.26)] backdrop-blur-[18px] max-mobile:h-[92vh] max-mobile:max-h-[92vh] max-mobile:max-w-none max-mobile:rounded-[26px_26px_0_0]">
        <header className="relative z-[5] flex shrink-0 flex-wrap items-center justify-between gap-[12px] border-b border-line bg-[rgba(255,253,248,0.88)] px-[28px] py-[16px] backdrop-blur-[16px] max-mobile:px-[18px] max-mobile:py-[14px]">
          <div className="flex items-center gap-[12px]">
            <span
              className={`rounded-full px-[13px] py-[6px] text-[0.7rem] font-bold tracking-[0.12em] uppercase ${accentPillMap[project.accent]}`}
            >
              {caseStudy.track === "qa"
                ? "QA Case Study"
                : "Engineering Case Study"}
            </span>
            <span className="text-[0.74rem] font-semibold tracking-[0.1em] text-muted tabular-nums">
              {String(effectiveIndex + 1).padStart(2, "0")} /{" "}
              {String(Math.max(1, allProjects.length)).padStart(2, "0")}
            </span>
          </div>
          <div className="flex items-center gap-[8px]">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-line bg-[rgba(251,248,241,0.9)] px-[15px] py-[8px] text-[0.78rem] font-semibold text-muted transition-[background,color,border-color] duration-180 ease-out hover:border-[rgba(122,38,56,0.25)] hover:text-wine"
              onClick={handleCopyLink}
              aria-label="Copy direct link to this case study"
            >
              {copied ? "Link copied ✓" : "Share link"}
            </button>
            <button
              type="button"
              className={caseCloseButton}
              onClick={onClose}
              ref={closeButtonRef}
              aria-label="Close case study"
            >
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        </header>

        <div
          className="flex min-h-0 flex-1 flex-col gap-[32px] overflow-x-hidden overflow-y-auto overscroll-contain px-[36px] pt-[34px] pb-[40px] max-mobile:gap-[24px] max-mobile:px-[20px] max-mobile:pt-[24px] max-mobile:pb-[32px]"
          ref={scrollContainerRef}
        >
          <div>
            <p className={`${eyebrowBase} mb-[10px] text-[0.72rem] text-wine`}>
              {project.eyebrow}
            </p>
            <h2
              id="case-study-title"
              className="m-0 mb-[14px] text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.08] tracking-[-0.035em] text-wine"
            >
              {project.title}
            </h2>
            <p className="m-0 mb-[24px] font-serif text-[1.2rem] leading-[1.48] text-ink max-mobile:text-[1.06rem]">
              {caseStudy.subtitle}
            </p>

            <div className="grid grid-cols-3 gap-[16px] rounded-[20px] border border-line bg-[rgba(251,248,241,0.78)] px-[20px] py-[18px] max-mobile:grid-cols-1">
              <div className="flex min-w-0 flex-col gap-[4px]">
                <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  Role
                </span>
                <strong className="text-[0.86rem] leading-[1.4] font-semibold text-ink">
                  {caseStudy.role}
                </strong>
              </div>
              <div className="flex min-w-0 flex-col gap-[4px]">
                <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  Context
                </span>
                <strong className="text-[0.86rem] leading-[1.4] font-semibold text-ink">
                  {caseStudy.context}
                </strong>
              </div>
              <div className="flex min-w-0 flex-col gap-[4px]">
                <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  Focus area
                </span>
                <strong className="text-[0.86rem] leading-[1.4] font-semibold text-ink">
                  {caseStudy.focus}
                </strong>
              </div>
            </div>

            {caseStudy.team && caseStudy.team.length > 0 && (
              <div className="mt-[16px] rounded-[20px] border border-line bg-[rgba(251,248,241,0.78)] px-[20px] py-[18px]">
                <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {caseStudy.teamLabel ?? "Team · Group AM-03"}
                </span>
                <ul className="m-0 mt-[10px] grid list-none grid-cols-2 gap-x-[16px] gap-y-[8px] p-0 max-mobile:grid-cols-1">
                  {caseStudy.team.map((member) => (
                    <li
                      key={member.name}
                      className="text-[0.86rem] leading-[1.4] text-ink"
                    >
                      <CreditName credit={member} />
                      <span className="text-muted"> — {member.role}</span>
                    </li>
                  ))}
                </ul>
                {caseStudy.advisor && (
                  <p className="m-0 mt-[12px] border-t border-line pt-[10px] text-[0.86rem] leading-[1.4] text-ink">
                    <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                      {caseStudy.advisor.role}
                    </span>{" "}
                    <CreditName credit={caseStudy.advisor} />
                  </p>
                )}
              </div>
            )}

            {caseStudy.panel && caseStudy.panel.length > 0 && (
              <div className="mt-[16px] rounded-[20px] border border-line bg-[rgba(251,248,241,0.78)] px-[20px] py-[18px]">
                <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  Panel of Examiners
                </span>
                <ul className="m-0 mt-[10px] grid list-none grid-cols-2 gap-x-[16px] gap-y-[8px] p-0 max-mobile:grid-cols-1">
                  {caseStudy.panel.map((examiner) => (
                    <li
                      key={examiner.name}
                      className="text-[0.86rem] leading-[1.4] text-ink"
                    >
                      <CreditName credit={examiner} />
                      <span className="text-muted"> — {examiner.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-[20px] flex flex-wrap items-center gap-[10px]">
              {liveDemoUrl && (
                <a
                  href={liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonPrimaryCompact}
                >
                  <span className={liveDemoDot} aria-hidden="true" />
                  {liveDemoLabel ??
                    (projectUrl ? "Live demo" : "Visit live site")}{" "}
                  <ExternalIcon />
                </a>
              )}
              {project.paperLink && (
                <a
                  href={project.paperLink}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonSecondaryCompact}
                >
                  Research paper <ExternalIcon />
                </a>
              )}
              <CodebaseLinks
                key={project.slug}
                primaryUrl={projectUrl}
                primaryLabel={projectLinkLabel}
                singleLabel="View repository"
                multiLabel="View repositories"
                extraLinks={project.extraLinks}
                variant="drawer"
              />
              {[liveStatusNote, paperStatusNote]
                .filter((note): note is string => Boolean(note))
                .map((note) => (
                  <span
                    key={note}
                    className="inline-flex items-center rounded-full border border-line bg-[rgba(251,248,241,0.85)] px-[14px] py-[8px] text-[0.78rem] font-medium text-muted"
                  >
                    {note}
                  </span>
                ))}
            </div>
          </div>

          <div
            className={`${projectVisualTrigger} overflow-hidden rounded-[22px] border border-line ${accentGradientMap[project.accent]}`}
            role="button"
            tabIndex={0}
            aria-label={`View picture for ${project.title}`}
            onClick={() =>
              setLightboxImage({
                src: project.image,

                alt: `${project.title} screenshot`,

                title: project.title,

                eyebrow: project.eyebrow,

                accent: project.accent,
              })
            }
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()

                setLightboxImage({
                  src: project.image,

                  alt: `${project.title} screenshot`,

                  title: project.title,

                  eyebrow: project.eyebrow,

                  accent: project.accent,
                })
              }
            }}
          >
            <div className={browserBar}>
              <span className={browserBarDot} />
              <span className={browserBarDot} />
              <span className={browserBarDot} />
            </div>
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="block max-h-[360px] w-full object-cover object-top transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
            <span className={`${projectCaseBadge} right-[14px] bottom-[14px]`}>
              View picture <ArrowIcon />
            </span>
          </div>

          <div
            className="grid grid-cols-3 gap-[14px] max-mobile:grid-cols-1"
            aria-label="Case study highlights"
          >
            {caseStudy.metrics.map((metric) => (
              <div
                className="flex flex-col gap-[6px] rounded-[20px] border border-line bg-[rgba(251,248,241,0.85)] px-[20px] py-[18px]"
                key={metric.label}
              >
                <strong className="font-serif text-[1.5rem] leading-[1.15] text-wine">
                  {metric.value}
                </strong>
                <span className="text-[0.78rem] leading-[1.45] text-muted">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[28px]">
            {caseStudy.sections.map((section) => (
              <section
                className="border-t border-line pt-[24px]"
                key={section.eyebrow}
              >
                <p
                  className={`${eyebrowBase} mb-[8px] text-[0.66rem] text-wine`}
                >
                  {section.eyebrow}
                </p>
                <h3 className="m-0 mb-[12px] text-[1.4rem] leading-[1.25] text-wine">
                  {section.title}
                </h3>
                <p className="m-0 text-[0.93rem] leading-[1.68] text-muted">
                  {section.body}
                </p>
                {section.image && (
                  <figure className="mt-[16px] mr-0 mb-0 ml-0">
                    <button
                      type="button"
                      className={`${projectVisualTrigger} w-full overflow-hidden rounded-[18px] border border-line p-0 text-left ${accentGradientMap[project.accent]}`}
                      aria-label={`View picture: ${section.imageAlt ?? section.title}`}
                      onClick={() =>
                        setLightboxImage({
                          src: section.image!,

                          alt: section.imageAlt ?? section.title,

                          title: section.title,

                          eyebrow: section.eyebrow,

                          caption: section.imageCaption,

                          accent: project.accent,
                        })
                      }
                    >
                      <img
                        src={section.image}
                        alt={section.imageAlt ?? section.title}
                        className={`block max-h-[300px] w-full object-cover ${
                          section.imagePosition === "center"
                            ? "object-center"
                            : section.imagePosition === "bottom"
                              ? "object-bottom"
                              : "object-top"
                        } transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]`}
                        loading="lazy"
                      />
                      <span
                        className={`${projectCaseBadge} right-[14px] bottom-[14px]`}
                      >
                        View picture <ArrowIcon />
                      </span>
                    </button>
                    {section.imageCaption && (
                      <figcaption className="mt-[8px] text-[0.78rem] leading-[1.5] text-muted">
                        {section.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
                {section.gallery && section.gallery.length > 0 && (
                  <div className="mt-[16px] grid grid-cols-2 gap-[14px] max-mobile:grid-cols-1">
                    {section.gallery.map((item) => (
                      <figure className="m-0" key={item.src}>
                        <button
                          type="button"
                          className={`${projectVisualTrigger} w-full overflow-hidden rounded-[18px] border border-line p-0 text-left ${accentGradientMap[project.accent]}`}
                          aria-label={`View picture: ${item.alt}`}
                          onClick={() =>
                            setLightboxImage({
                              src: item.src,

                              alt: item.alt,

                              title: section.title,

                              eyebrow: section.eyebrow,

                              caption: item.caption,

                              accent: project.accent,
                            })
                          }
                        >
                          <img
                            src={item.src}
                            alt={item.alt}
                            className="block h-auto max-h-none w-full object-contain transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                          <span
                            className={`${projectCaseBadge} right-[14px] bottom-[14px]`}
                          >
                            View picture <ArrowIcon />
                          </span>
                        </button>
                        {item.caption && (
                          <figcaption className="mt-[8px] text-[0.78rem] leading-[1.5] text-muted">
                            {item.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-[14px] mr-0 mb-0 ml-0 flex list-none flex-col gap-[10px] p-0 text-[0.89rem] text-ink">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-[20px] leading-[1.58] before:absolute before:top-[9px] before:left-0 before:h-[7px] before:w-[7px] before:rounded-full before:bg-sage before:content-['']"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="border-t border-line pt-[22px]">
            <p className={`${eyebrowBase} mb-[12px] text-[0.66rem] text-wine`}>
              Tools & technologies used
            </p>
            <div className={tagList}>
              {project.tags.map((tag) => (
                <span key={tag} className={tagPill}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <aside
            className={`flex flex-col gap-[8px] rounded-[22px] px-[26px] py-[24px] max-mobile:p-[20px] ${takeawayAccentMap[project.accent]}`}
          >
            <span className="text-[0.68rem] font-bold tracking-[0.14em] uppercase">
              Key takeaway
            </span>
            <strong className="font-serif text-[1.22rem] leading-[1.45] italic max-mobile:text-[1.08rem]">
              “{caseStudy.takeaway}”
            </strong>
          </aside>

          {(prevProject || nextProject) && (
            <nav
              className="grid grid-cols-2 gap-[14px] border-t border-line pt-[24px] max-mobile:grid-cols-1"
              aria-label="Other case studies"
            >
              {prevProject && (
                <button
                  type="button"
                  className="flex cursor-pointer flex-col gap-[4px] rounded-[18px] border border-line bg-[rgba(251,248,241,0.72)] px-[18px] py-[16px] text-left transition-[background,border-color,transform] duration-180 ease-out hover:-translate-y-[2px] hover:border-[rgba(122,38,56,0.26)] hover:bg-white"
                  onClick={() => onSelectProject(prevProject.slug)}
                >
                  <span className="inline-flex items-center gap-[6px] text-[0.68rem] font-bold tracking-[0.12em] text-sage-dark uppercase">
                    ← Previous case study
                  </span>
                  <strong className="font-serif text-[1.12rem] text-wine">
                    {prevProject.title}
                  </strong>
                  <small className="text-[0.72rem] text-muted">
                    {prevProject.eyebrow}
                  </small>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  className="flex cursor-pointer flex-col items-end gap-[4px] rounded-[18px] border border-line bg-[rgba(251,248,241,0.72)] px-[18px] py-[16px] text-right transition-[background,border-color,transform] duration-180 ease-out hover:-translate-y-[2px] hover:border-[rgba(122,38,56,0.26)] hover:bg-white max-mobile:items-start max-mobile:text-left"
                  onClick={() => onSelectProject(nextProject.slug)}
                >
                  <span className="inline-flex items-center gap-[6px] text-[0.68rem] font-bold tracking-[0.12em] text-sage-dark uppercase">
                    Next case study <ArrowIcon />
                  </span>
                  <strong className="font-serif text-[1.12rem] text-wine">
                    {nextProject.title}
                  </strong>
                  <small className="text-[0.72rem] text-muted">
                    {nextProject.eyebrow}
                  </small>
                </button>
              )}
            </nav>
          )}
        </div>
      </aside>
      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>,

    document.body,
  )
}
