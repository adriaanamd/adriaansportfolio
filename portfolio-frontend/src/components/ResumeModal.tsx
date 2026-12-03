import { useRef } from "react"
import { createPortal } from "react-dom"

import { activeResumeHref } from "../data/resume"
import { useDialogEffects } from "../lib/use-dialog-effects"
import {
  buttonPrimaryCompact,
  caseCloseButton,
  eyebrowBase,
} from "../styles/ui"
import ExternalIcon from "./ExternalIcon"

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 3v10M6 9l4 4 4-4M4 16h12" />
    </svg>
  )
}

function getResumeFilename(href: string) {
  const pathWithoutQuery = href.split(/[?#]/)[0] ?? ""
  return (
    pathWithoutQuery.split("/").filter(Boolean).pop() ||
    "adriaan-dimate-resume.pdf"
  )
}

/**
 * Modal preview for inspecting and downloading Adriaan's CV PDF in-place.
 */
export default function ResumeModal({
  open,
  resumeHref = activeResumeHref,
  onClose,
}: {
  open: boolean
  resumeHref?: string
  onClose: () => void
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useDialogEffects({
    isOpen: open,
    onClose,
    initialFocusRef: closeButtonRef,
  })

  if (!open || typeof document === "undefined") {
    return null
  }

  const resumeFilename = getResumeFilename(resumeHref)

  return createPortal(
    <div
      className="fixed inset-0 z-[105] flex animate-[case-backdrop-in_220ms_ease_forwards] items-center justify-center overscroll-contain bg-[rgba(34,28,25,0.58)] p-[20px] backdrop-blur-[12px] max-mobile:items-end max-mobile:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="relative flex h-[min(90vh,860px)] w-full max-w-[960px] animate-[portrait-modal-in_260ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.94)] bg-[linear-gradient(160deg,var(--color-paper),var(--color-cream))] shadow-[0_36px_96px_rgba(34,20,16,0.34),inset_0_0_0_1px_rgba(122,38,56,0.08)] backdrop-blur-[18px] max-mobile:h-[92vh] max-mobile:rounded-[28px_28px_0_0]">
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-[12px] border-b border-dashed border-[rgba(122,38,56,0.18)] bg-[rgba(255,253,248,0.92)] px-[26px] py-[16px] max-mobile:px-[16px] max-mobile:py-[14px]">
          <div className="min-w-0">
            <p
              className={`${eyebrowBase} mb-[4px] truncate text-[0.62rem] text-wine`}
            >
              Curriculum Vitae · PDF Preview
            </p>
            <h2
              id="resume-modal-title"
              className="m-0 truncate text-[1.35rem] leading-[1.2] text-wine max-mobile:text-[1.1rem]"
            >
              Adriaan M. Dimate — Resume
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-[10px]">
            <a
              href={resumeHref}
              download={resumeFilename}
              className={buttonPrimaryCompact}
            >
              <DownloadIcon />
              Download CV
            </a>
            <button
              type="button"
              className={caseCloseButton}
              onClick={onClose}
              ref={closeButtonRef}
              aria-label="Close resume preview"
            >
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col bg-[rgba(241,229,210,0.22)] p-[16px] max-mobile:p-[10px]">
          <div className="relative flex min-h-0 flex-1 overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_14px_38px_rgba(41,28,22,0.1)]">
            <iframe
              title="Adriaan M. Dimate Resume PDF preview"
              src={resumeHref}
              className="h-full w-full border-0 bg-white"
            />
          </div>
        </div>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-[10px] border-t border-dashed border-[rgba(122,38,56,0.18)] bg-[rgba(255,253,248,0.9)] px-[26px] py-[12px] text-[0.76rem] text-muted max-mobile:px-[16px] max-mobile:py-[10px]">
          <span className="truncate font-medium">{resumeFilename}</span>
          <a
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[5px] font-semibold text-wine transition-colors duration-180 ease-out hover:text-wine-dark"
          >
            Open in new tab <ExternalIcon />
          </a>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
