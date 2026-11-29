import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"

import type { ProjectAccent } from "../data/projects/types"
import { accentGradientMap, caseCloseButton, eyebrowBase } from "../styles/ui"

export interface LightboxImage {
  src: string
  alt: string
  title: string
  eyebrow?: string
  caption?: string
  accent?: ProjectAccent
}

/**
 * Full-resolution modal lightbox for inspecting project preview screenshots.
 */
export default function ImageLightbox({
  image,
  onClose,
}: {
  image: LightboxImage | null
  onClose: () => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const isOpen = Boolean(image)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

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
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus({ preventScroll: true })
      }
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    // Capture phase ensures Escape closes only the top lightbox when layered over CaseStudyDrawer.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation()
        event.stopImmediatePropagation()
        onClose()
      }
    }

    window.addEventListener("keydown", handleKeyDown, true)
    return () => window.removeEventListener("keydown", handleKeyDown, true)
  }, [isOpen, onClose])

  if (!image || typeof document === "undefined") {
    return null
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex animate-[case-backdrop-in_220ms_ease_forwards] items-center justify-center overscroll-contain bg-[rgba(34,28,25,0.68)] p-[24px] backdrop-blur-[12px] max-mobile:p-[12px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="image-lightbox-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="relative flex max-h-[calc(100vh-48px)] w-full max-w-[1080px] animate-[portrait-modal-in_260ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.92)] bg-paper shadow-[0_36px_96px_rgba(34,20,16,0.38)] backdrop-blur-[18px] max-mobile:max-h-[calc(100vh-24px)] max-mobile:rounded-[22px]">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-[12px] border-b border-line bg-[rgba(255,253,248,0.92)] px-[26px] py-[16px] max-mobile:px-[18px] max-mobile:py-[14px]">
          <div className="min-w-0">
            {image.eyebrow && (
              <p
                className={`${eyebrowBase} mb-[4px] truncate text-[0.62rem] text-wine`}
              >
                {image.eyebrow}
              </p>
            )}
            <h2
              id="image-lightbox-title"
              className="m-0 truncate text-[1.35rem] leading-[1.2] text-wine max-mobile:text-[1.12rem]"
            >
              {image.title}
            </h2>
          </div>
          <button
            type="button"
            className={caseCloseButton}
            onClick={onClose}
            ref={closeButtonRef}
            aria-label="Close picture preview"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </header>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto overscroll-contain p-[24px] max-mobile:p-[14px]">
          <div
            className={`overflow-hidden rounded-[18px] border border-line p-[10px] shadow-[0_18px_48px_rgba(41,28,22,0.14)] max-mobile:p-[6px] ${
              accentGradientMap[image.accent ?? "wine"]
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="block max-h-[calc(100vh-220px)] w-auto max-w-full rounded-[12px] bg-paper object-contain max-mobile:max-h-[calc(100vh-190px)]"
            />
          </div>
          {image.caption && (
            <p className="mt-[14px] mb-0 max-w-[760px] text-center text-[0.84rem] leading-[1.55] text-muted">
              {image.caption}
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
