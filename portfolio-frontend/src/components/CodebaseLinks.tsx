import { useEffect, useId, useRef, useState } from "react"

import type { ProjectLink } from "../data/projects/types"
import { buttonSecondaryCompact } from "../styles/ui"
import ArrowIcon from "./ArrowIcon"
import ExternalIcon from "./ExternalIcon"

type CodebaseLinksProps = {
  primaryUrl?: string
  primaryLabel?: string
  singleLabel: string
  multiLabel?: string
  extraLinks?: ProjectLink[]
  variant: "card" | "archive" | "drawer"
  singleIcon?: "external" | "arrow"
  onOpenChange?: (open: boolean) => void
}

function buildCodebaseLinks(
  primaryUrl: string | undefined,
  primaryLabel: string | undefined,
  extraLinks: ProjectLink[] | undefined,
): ProjectLink[] {
  const links: ProjectLink[] = []
  if (primaryUrl) {
    links.push({
      label: primaryLabel ?? "Main repository",
      url: primaryUrl,
    })
  }
  if (extraLinks) {
    for (const extra of extraLinks) {
      links.push(extra)
    }
  }
  return links
}

function formatRepoSlug(url: string): string | null {
  try {
    const parsed = new URL(url)
    const parts = parsed.pathname.replace(/^\/+|\/+$/g, "").split("/")
    if (
      (parsed.hostname === "github.com" || parsed.hostname === "gitlab.com") &&
      parts.length >= 2
    ) {
      return `${parts[0]}/${parts[1]}`
    }
    return parsed.hostname + parsed.pathname
  } catch {
    return null
  }
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`transition-transform duration-180 ease-out${
        open ? " rotate-180" : ""
      }`}
    >
      <path d="M5.5 7.75 10 12.25l4.5-4.5" />
    </svg>
  )
}

export default function CodebaseLinks({
  primaryUrl,
  primaryLabel,
  singleLabel,
  multiLabel = "View code",
  extraLinks,
  variant,
  singleIcon = "external",
  onOpenChange,
}: CodebaseLinksProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const onOpenChangeRef = useRef(onOpenChange)
  onOpenChangeRef.current = onOpenChange
  const menuId = useId()

  const items = buildCodebaseLinks(primaryUrl, primaryLabel, extraLinks)

  useEffect(() => {
    onOpenChangeRef.current?.(isOpen)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopImmediatePropagation()
        setIsOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    window.addEventListener("keydown", handleKeyDown, true)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      window.removeEventListener("keydown", handleKeyDown, true)
    }
  }, [isOpen])

  if (items.length === 0) {
    return null
  }

  const linkColorClass = isOpen ? "text-wine-dark" : "text-wine"
  const singleClass =
    variant === "card"
      ? `mt-0 inline-flex items-center gap-[6px] text-[0.82rem] font-semibold ${linkColorClass}`
      : variant === "archive"
        ? `inline-flex items-center gap-[8px] text-[0.8rem] font-semibold ${linkColorClass} hover:text-wine-dark hover:underline hover:underline-offset-[4px]`
        : buttonSecondaryCompact

  if (items.length === 1) {
    return (
      <a
        href={items[0].url}
        target="_blank"
        rel="noreferrer"
        className={singleClass}
      >
        {singleLabel}{" "}
        {singleIcon === "arrow" ? <ArrowIcon /> : <ExternalIcon />}
      </a>
    )
  }

  const wrapperPositionClass =
    variant === "drawer" ? "relative z-[15]" : "static"
  const placementClass =
    variant === "card"
      ? "right-0 bottom-[calc(100%+10px)] left-0"
      : variant === "archive"
        ? "bottom-[calc(100%+10px)] left-0 w-full max-w-[340px]"
        : "top-[calc(100%+10px)] left-0 w-[min(320px,calc(100vw-64px))]"
  const triggerClass = `${singleClass} cursor-pointer${
    variant === "drawer"
      ? isOpen
        ? " !text-wine-dark"
        : ""
      : " border-0 bg-transparent p-0"
  }`

  return (
    <div ref={containerRef} className={`inline-flex ${wrapperPositionClass}`}>
      <button
        ref={triggerRef}
        type="button"
        className={triggerClass}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{multiLabel}</span>
        <span className="inline-flex min-w-[19px] items-center justify-center rounded-full border border-[rgba(122,38,56,0.14)] bg-wine-soft px-[6px] py-[3px] text-[0.68rem] leading-none font-bold text-wine tabular-nums">
          {items.length}
        </span>
        <ChevronIcon open={isOpen} />
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={`${multiLabel} repositories`}
          className={`absolute z-[40] flex animate-[codebase-menu-in_150ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col gap-[3px] rounded-[16px] border border-[rgba(122,38,56,0.16)] bg-[rgba(255,253,248,0.97)] p-[8px] shadow-[0_18px_44px_rgba(41,28,22,0.16)] backdrop-blur-[18px] ${placementClass}`}
        >
          <div className="px-[10px] pt-[4px] pb-[6px] text-[0.62rem] font-semibold tracking-[0.12em] text-muted uppercase">
            {items.length} repositories
          </div>
          {items.map((item) => {
            const slug = formatRepoSlug(item.url)
            return (
              <a
                key={item.url}
                role="menuitem"
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group/item flex items-center justify-between gap-[10px] rounded-[11px] px-[10px] py-[8px] text-ink no-underline transition-[background,color] duration-150 ease-out hover:bg-wine-soft hover:text-wine focus-visible:bg-wine-soft focus-visible:text-wine focus-visible:outline-none [&_svg]:h-[0.95em] [&_svg]:w-[0.95em] [&_svg]:shrink-0 [&_svg]:text-wine"
                onClick={() => setIsOpen(false)}
              >
                <span className="flex min-w-0 flex-col gap-[1px]">
                  <span className="text-[0.82rem] leading-[1.3] font-semibold">
                    {item.label}
                  </span>
                  {slug && (
                    <span className="truncate text-[0.7rem] leading-[1.25] text-muted group-hover/item:text-wine-dark group-focus-visible/item:text-wine-dark">
                      {slug}
                    </span>
                  )}
                </span>
                <ExternalIcon />
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
