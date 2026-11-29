import { useState } from "react"
import type { FeaturedProject } from "../data/projects/types"
import {
  caseStudyTrigger,
  eyebrowBase,
  glassSurface,
  liveDemoDot,
  projectCaseBadge,
  projectTitleButton,
  projectVisualTrigger,
  tagList,
  tagPill,
} from "../styles/ui"
import ArrowIcon from "./ArrowIcon"
import CodebaseLinks from "./CodebaseLinks"
import ExternalIcon from "./ExternalIcon"
import ProjectVisual from "./ProjectVisual"

export default function ProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: FeaturedProject
  index: number
  onOpenCaseStudy: (slug: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const projectLinkClass =
    "mt-0 inline-flex items-center gap-[6px] text-[0.82rem] font-semibold text-wine"

  return (
    <article
      className={`${glassSurface} flex flex-col overflow-visible rounded-[24px] transition-[transform,box-shadow] duration-[220ms] ease-out hover:-translate-y-[5px] hover:shadow-[0_28px_70px_rgba(74,51,41,0.13)]${
        menuOpen ? " relative z-[30]" : ""
      }`}
    >
      <div
        className={projectVisualTrigger}
        role="button"
        tabIndex={0}
        aria-label={`Read mini case study for ${project.title}`}
        onClick={() => onOpenCaseStudy(project.slug)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            onOpenCaseStudy(project.slug)
          }
        }}
      >
        <ProjectVisual project={project} />
        <span className={projectCaseBadge}>
          Read case study <ArrowIcon />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-[24px] pt-[22px] pb-[27px]">
        <p className={`${eyebrowBase} mb-[10px] text-[0.61rem] text-wine`}>
          {project.eyebrow}
        </p>
        <h3 className="m-0 mb-[12px] text-[1.6rem] text-wine">
          <button
            type="button"
            className={projectTitleButton}
            onClick={() => onOpenCaseStudy(project.slug)}
          >
            {project.title}
          </button>
        </h3>
        <p className="min-h-[84px] text-[0.86rem] text-muted">
          {project.description}
        </p>
        <div className={`${tagList} mb-[20px]`}>
          {project.tags.map((tag) => (
            <span key={tag} className={tagPill}>
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-[14px] border-t border-line pt-[18px]">
          <button
            type="button"
            className={caseStudyTrigger}
            onClick={() => onOpenCaseStudy(project.slug)}
          >
            Read mini case study <ArrowIcon />
          </button>
          <div className="relative mt-0 flex flex-wrap items-center gap-x-[14px] gap-y-[10px]">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className={projectLinkClass}
              >
                <span className={liveDemoDot} aria-hidden="true" />
                {project.liveLabel ?? "Live demo"} <ExternalIcon />
              </a>
            )}
            {project.paperLink && (
              <a
                href={project.paperLink}
                target="_blank"
                rel="noreferrer"
                className={projectLinkClass}
              >
                Research paper <ExternalIcon />
              </a>
            )}
            <CodebaseLinks
              primaryUrl={project.link}
              primaryLabel={project.linkLabel}
              singleLabel="View code"
              multiLabel="View code"
              extraLinks={project.extraLinks}
              variant="card"
              onOpenChange={setMenuOpen}
            />
            {project.liveStatusNote && (
              <span className="text-[0.76rem] font-medium text-muted">
                {project.liveStatusNote}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
