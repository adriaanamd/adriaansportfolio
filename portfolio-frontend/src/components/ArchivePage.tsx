import { useCallback, useEffect, useMemo, useState } from "react"
import { Link } from "@tanstack/react-router"

import type { ArchiveProject, CaseStudy } from "../data/projects/types"
import {
  accentPillMap,
  buttonCream,
  caseStudyTrigger,
  eyebrowText,
  glassSurface,
  liveDemoDot,
  projectTitleButton,
  tagList,
  tagPill,
} from "../styles/ui"
import ArrowIcon from "./ArrowIcon"
import CaseStudyDrawer from "./CaseStudyDrawer"
import CodebaseLinks from "./CodebaseLinks"
import ExternalIcon from "./ExternalIcon"
import ImageLightbox, { type LightboxImage } from "./ImageLightbox"
import ProjectVisual from "./ProjectVisual"
import ScrollFade from "./ScrollFade"
import SiteHeader from "./SiteHeader"

export function ArchivePage({ projects }: { projects: ArchiveProject[] }) {
  const caseStudyProjects = useMemo(
    () =>
      projects.filter(
        (project): project is ArchiveProject & { caseStudy: CaseStudy } =>
          Boolean(project.caseStudy),
      ),
    [projects],
  )

  const [activeCaseSlug, setActiveCaseSlug] = useState<string | null>(null)
  const [activeLightboxImage, setActiveLightboxImage] =
    useState<LightboxImage | null>(null)
  const [openMenuSlug, setOpenMenuSlug] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const caseParam = params.get("case")
    if (
      caseParam &&
      caseStudyProjects.some((project) => project.slug === caseParam)
    ) {
      setActiveCaseSlug(caseParam)
    }
  }, [caseStudyProjects])

  const handleOpenCaseStudy = useCallback((slug: string) => {
    setActiveCaseSlug(slug)
  }, [])

  const handleCloseCaseStudy = useCallback(() => {
    setActiveCaseSlug(null)
  }, [])

  const handleViewPicture = useCallback((project: ArchiveProject) => {
    setActiveLightboxImage({
      src: project.image,
      alt: `${project.title} project preview`,
      title: project.title,
      eyebrow: project.eyebrow,
      accent: project.accent,
    })
  }, [])

  const handleCloseLightbox = useCallback(() => {
    setActiveLightboxImage(null)
  }, [])

  const activeProject = useMemo(
    () =>
      caseStudyProjects.find((project) => project.slug === activeCaseSlug) ??
      null,
    [caseStudyProjects, activeCaseSlug],
  )

  const archiveLinkClass =
    "inline-flex items-center gap-[8px] text-[0.8rem] font-semibold text-wine hover:text-wine-dark hover:underline hover:underline-offset-[4px]"

  return (
    <main className="min-h-screen bg-cream bg-[radial-gradient(circle_at_8%_18%,rgba(124,146,101,0.12),transparent_25%),radial-gradient(circle_at_92%_45%,rgba(122,38,56,0.1),transparent_24%)]">
      <SiteHeader archive />

      <ScrollFade
        as="section"
        className="mx-auto max-w-[1144px] px-[28px] pt-[170px] pb-[72px] max-mobile:px-[20px] max-mobile:pt-[120px] max-mobile:pb-[56px]"
      >
        <Link
          to="/"
          hash="work"
          className="mb-[52px] inline-block text-[0.78rem] font-medium text-muted hover:text-wine max-mobile:mb-[36px]"
        >
          ← Back to selected work
        </Link>
        <p className={eyebrowText}>
          Selected archive · Additional significant work
        </p>
        <h1 className="m-0 max-w-[900px] text-[clamp(3.4rem,7vw,5.8rem)] leading-[1.02] tracking-[-0.05em] text-wine max-mobile:text-[clamp(2.35rem,11vw,4.2rem)] max-mobile:break-words">
          More significant builds & QA work.
        </h1>
        <p className="mt-[24px] mr-0 mb-0 ml-0 max-w-[660px] text-[1.02rem] leading-[1.7] text-muted">
          Beyond the six featured case studies, these projects represent
          additional production builds, model acceptance and real-time systems,
          and live multiplayer QA engagements.
        </p>
      </ScrollFade>

      <ScrollFade
        as="section"
        className="mx-auto max-w-[1200px] px-[28px] pt-0 pb-[120px] max-mobile:px-[20px] max-mobile:pt-0 max-mobile:pb-[80px]"
      >
        <div className="mb-[32px] flex items-center justify-between border-b border-line pb-[14px] text-[0.7rem] tracking-[0.12em] text-muted uppercase">
          <span>Curated archive</span>
          <strong className="text-wine">
            {String(projects.length).padStart(2, "0")} significant projects
          </strong>
        </div>
        <div className="grid grid-cols-2 gap-[22px] max-mobile:grid-cols-1">
          {projects.map((project, index) => {
            const hasCaseStudy = Boolean(project.caseStudy)

            return (
              <article
                className={`${glassSurface} group/dump flex flex-col rounded-[26px] p-[28px] transition-[transform,box-shadow] duration-[220ms] ease-out hover:-translate-y-[4px] hover:shadow-[0_28px_70px_rgba(74,51,41,0.14)] max-mobile:p-[22px]${
                  openMenuSlug === project.slug ? " relative z-[30]" : ""
                }`}
                key={project.slug}
              >
                <div className="flex flex-wrap items-center justify-between gap-[10px] text-[0.7rem] text-muted">
                  <span className="font-semibold tracking-[0.08em] uppercase">
                    {String(index + 1).padStart(2, "0")} · {project.role}
                  </span>
                  <span
                    className={`rounded-full px-[13px] py-[6px] text-[0.7rem] font-bold tracking-[0.12em] uppercase ${accentPillMap[project.accent]}`}
                  >
                    {project.title}
                  </span>
                </div>

                <ProjectVisual
                  project={project}
                  variant="archive"
                  onViewPicture={() => handleViewPicture(project)}
                />

                <p className="m-0 mb-[8px] text-[0.68rem] font-semibold tracking-[0.11em] text-muted uppercase">
                  {project.eyebrow}
                </p>
                <h2 className="m-0 mb-[12px] text-[1.85rem] text-wine">
                  {hasCaseStudy ? (
                    <button
                      type="button"
                      className={projectTitleButton}
                      onClick={() => handleOpenCaseStudy(project.slug)}
                    >
                      {project.title}
                    </button>
                  ) : (
                    project.title
                  )}
                </h2>
                <p className="m-0 mb-[18px] text-[0.9rem] leading-[1.62] text-muted">
                  {project.description}
                </p>

                <ul className="m-0 mb-[22px] flex list-none flex-col gap-[8px] border-t border-line px-0 pt-[16px] pb-0 text-[0.84rem] text-ink">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[18px] leading-[1.54] before:absolute before:top-[8px] before:left-0 before:h-[6px] before:w-[6px] before:rounded-full before:bg-sage before:content-['']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className={`${tagList} mt-auto mb-[22px]`}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={tagPill}>
                      {tag}
                    </span>
                  ))}
                </div>

                {hasCaseStudy && (
                  <button
                    type="button"
                    className={`${caseStudyTrigger} mb-[14px]`}
                    onClick={() => handleOpenCaseStudy(project.slug)}
                  >
                    Read mini case study <ArrowIcon />
                  </button>
                )}

                <div className="relative flex flex-wrap items-center gap-x-[18px] gap-y-[12px] border-t border-line pt-[16px]">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={archiveLinkClass}
                    >
                      <span className={liveDemoDot} aria-hidden="true" />
                      {project.liveLabel ??
                        (project.repoUrl
                          ? "Live demo"
                          : "Visit live site")}{" "}
                      <ExternalIcon />
                    </a>
                  )}
                  {project.paperLink && (
                    <a
                      href={project.paperLink}
                      target="_blank"
                      rel="noreferrer"
                      className={archiveLinkClass}
                    >
                      Research paper <ExternalIcon />
                    </a>
                  )}
                  <CodebaseLinks
                    primaryUrl={project.repoUrl}
                    primaryLabel={project.repoLabel}
                    singleLabel="View repository"
                    multiLabel="View repositories"
                    extraLinks={project.extraLinks}
                    variant="archive"
                    singleIcon="arrow"
                    onOpenChange={(open) =>
                      setOpenMenuSlug((prev) =>
                        open
                          ? project.slug
                          : prev === project.slug
                            ? null
                            : prev,
                      )
                    }
                  />
                  {[project.liveStatusNote, project.paperStatusNote]
                    .filter((note): note is string => Boolean(note))
                    .map((note) => (
                      <span
                        key={note}
                        className="text-[0.76rem] font-medium text-muted"
                      >
                        {note}
                      </span>
                    ))}
                </div>
              </article>
            )
          })}
        </div>
      </ScrollFade>

      <ScrollFade
        as="section"
        className="flex items-center justify-between bg-wine px-[max(28px,calc((100%-1144px)/2))] py-[55px] text-white max-mobile:flex-col max-mobile:items-start max-mobile:gap-[22px] max-mobile:px-[20px]"
      >
        <p className="m-0 font-serif text-[1.6rem]">
          Looking for the six primary case studies?
        </p>
        <Link to="/" hash="work" className={buttonCream}>
          Back to featured work <ArrowIcon />
        </Link>
      </ScrollFade>

      <CaseStudyDrawer
        project={activeProject}
        allProjects={caseStudyProjects}
        onSelectProject={handleOpenCaseStudy}
        onClose={handleCloseCaseStudy}
      />
      <ImageLightbox
        image={activeLightboxImage}
        onClose={handleCloseLightbox}
      />
    </main>
  )
}

export default ArchivePage
