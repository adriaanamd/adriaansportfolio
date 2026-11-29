import type { ArchiveProject, FeaturedProject } from "../data/projects/types"
import {
  accentGradientMap,
  browserBar,
  browserBarDot,
  projectCaseBadge,
  projectCaseBadgeArchive,
  projectVisualTrigger,
} from "../styles/ui"
import ArrowIcon from "./ArrowIcon"

export default function ProjectVisual({
  project,
  variant = "card",
  onViewPicture,
}: {
  project: Pick<FeaturedProject | ArchiveProject, "title" | "image" | "accent">
  variant?: "card" | "archive"
  onViewPicture?: () => void
}) {
  const frameClass =
    variant === "archive"
      ? "mt-[20px] mb-[22px] h-[240px] rounded-[18px] border border-line max-mobile:mt-[16px] max-mobile:mb-[18px] max-mobile:h-[200px]"
      : "m-[10px] h-[250px] rounded-[17px]"

  const imageHoverClass =
    variant === "archive"
      ? "group-hover/dump:scale-[1.03]"
      : "group-hover:scale-[1.03]"

  const badgeClass =
    variant === "archive" ? projectCaseBadgeArchive : projectCaseBadge

  const frame = (
    <div
      className={`relative overflow-hidden group-focus-visible:shadow-[0_0_0_3px_var(--color-wine)] ${frameClass} ${accentGradientMap[project.accent]}`}
    >
      <img
        className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${imageHoverClass}`}
        src={project.image}
        alt={`${project.title} project preview`}
        loading="lazy"
      />
      <div className={browserBar}>
        <span className={browserBarDot} />
        <span className={browserBarDot} />
        <span className={browserBarDot} />
      </div>
    </div>
  )

  if (!onViewPicture) {
    return frame
  }

  return (
    <div
      className={projectVisualTrigger}
      role="button"
      tabIndex={0}
      aria-label={`View picture for ${project.title}`}
      onClick={onViewPicture}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onViewPicture()
        }
      }}
    >
      {frame}
      <span className={badgeClass}>
        View picture <ArrowIcon />
      </span>
    </div>
  )
}
