import { useCallback, useEffect, useMemo, useState } from "react"
import { Link } from "@tanstack/react-router"

import ArrowIcon from "../components/ArrowIcon"
import CaseStudyDrawer from "../components/CaseStudyDrawer"
import ImageLightbox, { type LightboxImage } from "../components/ImageLightbox"
import ProjectCard from "../components/ProjectCard"
import ScrollFade from "../components/ScrollFade"
import {
  buttonPrimary,
  eyebrowText,
  sectionHeadingTitle,
  sectionShell,
  splitHeading,
  splitHeadingLead,
} from "../styles/ui"
import { significantArchiveProjects } from "../data/projects/archive"
import { qaFeaturedProjects } from "../data/projects/qa/qa-featured"
import { engineeringFeaturedProjects } from "../data/projects/swe/se-featured"
import type {
  ArchiveProject,
  CaseStudy,
  CaseStudyProject,
  FeaturedProject,
} from "../data/projects/types"

export default function Projects() {
  const allFeaturedProjects = useMemo(
    () => [...qaFeaturedProjects, ...engineeringFeaturedProjects],
    [],
  )

  const allCaseStudyProjects = useMemo<CaseStudyProject[]>(
    () => [
      ...allFeaturedProjects,
      ...significantArchiveProjects.filter(
        (project): project is ArchiveProject & { caseStudy: CaseStudy } =>
          Boolean(project.caseStudy),
      ),
    ],
    [allFeaturedProjects],
  )

  const [activeCaseSlug, setActiveCaseSlug] = useState<string | null>(null)
  const [activeLightboxImage, setActiveLightboxImage] =
    useState<LightboxImage | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const caseParam = params.get("case")
    if (
      caseParam &&
      allCaseStudyProjects.some((project) => project.slug === caseParam)
    ) {
      setActiveCaseSlug(caseParam)
    }
  }, [allCaseStudyProjects])

  const handleOpenCaseStudy = useCallback((slug: string) => {
    setActiveCaseSlug(slug)
  }, [])

  const handleCloseCaseStudy = useCallback(() => {
    setActiveCaseSlug(null)
  }, [])

  const handleViewPicture = useCallback((project: FeaturedProject) => {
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
      allCaseStudyProjects.find((project) => project.slug === activeCaseSlug) ??
      null,
    [allCaseStudyProjects, activeCaseSlug],
  )

  const projectsGridClass =
    "mt-[55px] grid grid-cols-3 gap-[22px] max-tablet:grid-cols-2 max-tablet:[&>*:last-child]:col-span-full max-tablet:[&>*:last-child]:max-w-[calc(50%-11px)] max-mobile:grid-cols-1 max-mobile:[&>*:last-child]:col-auto max-mobile:[&>*:last-child]:max-w-none"

  return (
    <section className={sectionShell} id="work">
      <ScrollFade>
        <div className={splitHeading}>
          <div>
            <p className={eyebrowText}>01 · Selected work</p>
            <h2 className={sectionHeadingTitle}>
              Quality assurance,
              <br />
              as a practice.
            </h2>
          </div>
          <p className={splitHeadingLead}>
            Not just finding bugs—understanding risk, protecting the user
            journey, and giving a team the confidence to release.
          </p>
        </div>
        <div className={projectsGridClass}>
          {qaFeaturedProjects.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              key={project.slug}
              onOpenCaseStudy={handleOpenCaseStudy}
              onViewPicture={handleViewPicture}
            />
          ))}
        </div>
      </ScrollFade>

      <ScrollFade>
        <div className={`${splitHeading} mt-[140px] max-mobile:mt-[100px]`}>
          <div>
            <p className={eyebrowText}>02 · Selected work</p>
            <h2 className={sectionHeadingTitle}>
              Software engineering,
              <br />
              built to be useful.
            </h2>
          </div>
          <p className={splitHeadingLead}>
            Product-minded applications shaped around clear problems,
            maintainable systems, and interfaces people can understand.
          </p>
        </div>
        <div className={projectsGridClass}>
          {engineeringFeaturedProjects.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              key={project.slug}
              onOpenCaseStudy={handleOpenCaseStudy}
              onViewPicture={handleViewPicture}
            />
          ))}
        </div>
        <div className="mt-[32px] flex items-center justify-between border-b border-line px-[2px] pt-[4px] pb-[36px] max-mobile:flex-col max-mobile:items-start max-mobile:gap-[18px]">
          <p className="m-0 text-[0.84rem] text-muted">
            Explore additional significant builds and live QA engagements—from
            cryptographic PDF signing to multiplayer beta testing.
          </p>
          <Link to="/" search={{ page: "archive" }} className={buttonPrimary}>
            View project archive <ArrowIcon />
          </Link>
        </div>
      </ScrollFade>

      <CaseStudyDrawer
        project={activeProject}
        allProjects={allFeaturedProjects}
        onSelectProject={handleOpenCaseStudy}
        onClose={handleCloseCaseStudy}
      />
      <ImageLightbox
        image={activeLightboxImage}
        onClose={handleCloseLightbox}
      />
    </section>
  )
}
