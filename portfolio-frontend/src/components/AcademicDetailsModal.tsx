import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { createPortal } from "react-dom"

import {
  type CourseCertification,
  courseCertifications,
} from "../data/academic/course-certifications"
import { characterReferences } from "../data/academic/character-references"
import { useDialogEffects } from "../lib/use-dialog-effects"
import {
  buttonPrimaryCompact,
  buttonSecondaryCompact,
  caseCloseButton,
  eyebrowBase,
} from "../styles/ui"
import ArrowIcon from "./ArrowIcon"
import ExternalIcon from "./ExternalIcon"

type AcademicDetailsTab = "certifications" | "references"

const tabs: AcademicDetailsTab[] = ["certifications", "references"]

const tabLabels: Record<AcademicDetailsTab, string> = {
  certifications: "Course certifications",
  references: "Character references",
}

function getCertificateFilename(href: string) {
  const pathWithoutQuery = href.split(/[?#]/)[0] ?? ""
  return pathWithoutQuery.split("/").filter(Boolean).pop() || "certificate.pdf"
}

export default function AcademicDetailsModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [activeTab, setActiveTab] =
    useState<AcademicDetailsTab>("certifications")
  const [selectedCertification, setSelectedCertification] =
    useState<CourseCertification | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const backButtonRef = useRef<HTMLButtonElement | null>(null)
  const tabRefs = useRef<Record<AcademicDetailsTab, HTMLButtonElement | null>>({
    certifications: null,
    references: null,
  })

  useEffect(() => {
    if (!open) {
      setSelectedCertification(null)
    }
  }, [open])

  useEffect(() => {
    if (selectedCertification) {
      backButtonRef.current?.focus({ preventScroll: true })
    }
  }, [selectedCertification])

  const handleClose = useCallback(() => {
    setSelectedCertification(null)
    onClose()
  }, [onClose])

  const handleEscape = useCallback(() => {
    if (selectedCertification) {
      setSelectedCertification(null)
      return
    }
    onClose()
  }, [selectedCertification, onClose])

  useDialogEffects({
    isOpen: open,
    onClose: handleEscape,
    initialFocusRef: closeButtonRef,
  })

  if (!open || typeof document === "undefined") {
    return null
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentTab: AcademicDetailsTab,
  ) {
    const currentIndex = tabs.indexOf(currentTab)
    let nextIndex = currentIndex

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = tabs[nextIndex]!
    setActiveTab(nextTab)
    tabRefs.current[nextTab]?.focus()
  }

  const modalWidthClass = selectedCertification
    ? "max-w-[840px]"
    : "max-w-[680px]"

  return createPortal(
    <div
      className="fixed inset-0 z-[105] flex animate-[case-backdrop-in_220ms_ease_forwards] items-center justify-center overscroll-contain bg-[rgba(34,28,25,0.58)] p-[20px] backdrop-blur-[12px] max-mobile:items-end max-mobile:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="academic-details-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose()
        }
      }}
    >
      <div
        className={`relative flex max-h-[min(88vh,820px)] w-full ${modalWidthClass} animate-[portrait-modal-in_260ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.94)] bg-[radial-gradient(circle_at_12%_14%,rgba(229,234,220,0.58),transparent_34%),linear-gradient(160deg,var(--color-paper),var(--color-cream))] shadow-[0_36px_96px_rgba(34,20,16,0.34),inset_0_0_0_1px_rgba(122,38,56,0.08)] max-mobile:max-h-[92vh] max-mobile:rounded-[28px_28px_0_0]`}
      >
        <header className="flex shrink-0 items-start justify-between gap-[18px] border-b border-dashed border-[rgba(122,38,56,0.18)] bg-[rgba(255,253,248,0.86)] px-[28px] py-[22px] max-mobile:px-[20px] max-mobile:py-[18px]">
          <div className="min-w-0">
            <p className={`${eyebrowBase} mb-[5px] text-[0.64rem] text-wine`}>
              Academic profile · Gordon College
            </p>
            <h2
              id="academic-details-title"
              className="m-0 font-serif text-[1.8rem] leading-[1.15] text-wine max-mobile:text-[1.5rem]"
            >
              Academic details
            </h2>
            <p className="mt-[6px] mb-0 text-[0.84rem] text-muted">
              Bachelor of Science in Computer Science
            </p>
          </div>
          <button
            type="button"
            className={caseCloseButton}
            onClick={handleClose}
            ref={closeButtonRef}
            aria-label="Close academic details"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto px-[28px] py-[24px] max-mobile:px-[20px] max-mobile:py-[20px]">
          {selectedCertification ? (
            <section
              aria-label={`${selectedCertification.title} certificate preview`}
              className="flex flex-col gap-[14px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-[10px]">
                <button
                  type="button"
                  ref={backButtonRef}
                  onClick={() => setSelectedCertification(null)}
                  className="inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-line bg-[rgba(255,253,248,0.88)] px-[14px] py-[8px] text-[0.78rem] font-semibold text-sage-dark transition-[background,border-color] duration-180 ease-out hover:border-[rgba(82,101,64,0.28)] hover:bg-sage-soft"
                >
                  <span aria-hidden="true">←</span> Back to certifications
                </button>
                <div className="flex flex-wrap items-center gap-[8px]">
                  <a
                    href={selectedCertification.pdfHref}
                    download={getCertificateFilename(
                      selectedCertification.pdfHref,
                    )}
                    className={buttonPrimaryCompact}
                  >
                    Download PDF
                  </a>
                  <a
                    href={selectedCertification.pdfHref}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonSecondaryCompact}
                  >
                    Open in new tab <ExternalIcon />
                  </a>
                </div>
              </div>

              <div className="rounded-[18px] border border-line bg-[rgba(255,253,248,0.82)] px-[18px] py-[14px]">
                <div className="flex flex-wrap items-start justify-between gap-[10px]">
                  <div className="min-w-0">
                    <h3 className="m-0 font-serif text-[1.25rem] leading-[1.25] text-wine">
                      {selectedCertification.title}
                    </h3>
                    <p className="mt-[4px] mb-0 text-[0.82rem] text-muted">
                      {selectedCertification.program} · Offered by{" "}
                      {selectedCertification.offeredBy} · Signed by{" "}
                      {selectedCertification.signatory}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-sage-soft px-[11px] py-[4px] text-[0.72rem] font-semibold whitespace-nowrap text-sage-dark">
                    {selectedCertification.completedDate}
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_14px_38px_rgba(41,28,22,0.1)]">
                <iframe
                  title={`${selectedCertification.title} certificate PDF preview`}
                  src={selectedCertification.pdfHref}
                  className="h-[min(56vh,500px)] w-full border-0 bg-white max-mobile:h-[52vh]"
                />
              </div>
            </section>
          ) : (
            <>
              <section
                className="relative mb-[24px] overflow-hidden rounded-[22px] border border-[rgba(82,101,64,0.14)] bg-sage-soft p-[22px] text-sage-dark max-mobile:p-[18px]"
                aria-label="Grade point average"
              >
                <span
                  className="pointer-events-none absolute -right-[16px] -bottom-[44px] font-serif text-[9rem] leading-none text-[rgba(82,101,64,0.07)]"
                  aria-hidden="true"
                >
                  92
                </span>
                <p className="relative z-[1] m-0 text-[0.65rem] font-bold tracking-[0.15em] uppercase">
                  Grade point average
                </p>
                <div className="relative z-[1] mt-[2px] flex items-baseline gap-[10px]">
                  <strong className="font-serif text-[3.2rem] leading-[1.1] tracking-[-0.04em] max-mobile:text-[2.7rem]">
                    92.75
                  </strong>
                  <span className="text-[0.8rem] font-semibold tracking-[0.08em] uppercase">
                    GPA
                  </span>
                </div>
              </section>

              <div
                className="mb-[16px] flex gap-[6px] rounded-full border border-line bg-[rgba(255,253,248,0.72)] p-[5px] max-mobile:gap-[3px]"
                role="tablist"
                aria-label="Additional academic details"
              >
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    id={`academic-tab-${tab}`}
                    type="button"
                    className={`min-h-[42px] flex-1 cursor-pointer rounded-full px-[14px] text-[0.78rem] font-semibold transition-[background,color,box-shadow] duration-180 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine max-mobile:px-[9px] max-mobile:text-[0.7rem] ${
                      activeTab === tab
                        ? "bg-wine text-white shadow-[0_8px_20px_rgba(122,38,56,0.18)]"
                        : "text-muted hover:bg-sage-soft hover:text-sage-dark"
                    }`}
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-controls={`academic-panel-${tab}`}
                    tabIndex={activeTab === tab ? 0 : -1}
                    onClick={() => setActiveTab(tab)}
                    onKeyDown={(event) => handleTabKeyDown(event, tab)}
                    ref={(element) => {
                      tabRefs.current[tab] = element
                    }}
                  >
                    {tabLabels[tab]}
                  </button>
                ))}
              </div>

              {tabs.map((tab) => (
                <section
                  key={tab}
                  id={`academic-panel-${tab}`}
                  className="min-h-[142px] rounded-[20px] border border-line bg-[rgba(255,253,248,0.78)] px-[22px] py-[20px] max-mobile:min-h-[128px] max-mobile:px-[17px] max-mobile:py-[17px]"
                  role="tabpanel"
                  aria-labelledby={`academic-tab-${tab}`}
                  tabIndex={0}
                  hidden={activeTab !== tab}
                >
                  <p className="m-0 mb-[7px] text-[0.66rem] font-bold tracking-[0.14em] text-sage-dark uppercase">
                    {tabLabels[tab]}
                  </p>
                  {tab === "certifications" ? (
                    <ul className="m-0 mt-[14px] flex list-none flex-col gap-[12px] p-0">
                      {courseCertifications.map((certification) => (
                        <li
                          key={certification.title}
                          className="rounded-[16px] border border-line bg-[rgba(255,255,255,0.72)] px-[18px] py-[15px] max-mobile:px-[14px] max-mobile:py-[13px]"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-[10px]">
                            <div className="min-w-0">
                              <h3 className="m-0 font-serif text-[1.15rem] leading-[1.3] text-wine">
                                {certification.title}
                              </h3>
                              <p className="mt-[4px] mb-0 text-[0.82rem] font-medium text-ink">
                                {certification.program} · Offered by{" "}
                                {certification.offeredBy}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-sage-soft px-[11px] py-[4px] text-[0.72rem] font-semibold whitespace-nowrap text-sage-dark">
                              {certification.completedDate}
                            </span>
                          </div>
                          <p className="mt-[8px] mb-0 text-[0.76rem] text-muted">
                            Signed by {certification.signatory}
                          </p>
                          <div className="mt-[12px] flex flex-wrap items-center gap-[8px]">
                            <button
                              type="button"
                              onClick={() =>
                                setSelectedCertification(certification)
                              }
                              className="inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-[rgba(122,38,56,0.18)] bg-wine-soft px-[13px] py-[6px] text-[0.76rem] font-semibold text-wine transition-[background,color,transform] duration-180 ease-out hover:-translate-y-px hover:bg-wine hover:text-white"
                            >
                              View PDF <ArrowIcon />
                            </button>
                            <a
                              href={certification.pdfHref}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-[5px] rounded-full border border-line bg-[rgba(255,253,248,0.86)] px-[12px] py-[6px] text-[0.76rem] font-semibold text-sage-dark transition-[background,border-color] duration-180 ease-out hover:border-[rgba(82,101,64,0.28)] hover:bg-sage-soft"
                            >
                              Open in new tab <ExternalIcon />
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="m-0 mt-[14px] flex list-none flex-col gap-[12px] p-0">
                      {characterReferences.map((reference) => (
                        <li
                          key={reference.email}
                          className="rounded-[16px] border border-line bg-[rgba(255,255,255,0.72)] px-[18px] py-[15px] max-mobile:px-[14px] max-mobile:py-[13px]"
                        >
                          <h3 className="m-0 font-serif text-[1.15rem] leading-[1.3] text-wine">
                            {reference.name}
                          </h3>
                          <p className="mt-[4px] mb-0 text-[0.82rem] font-medium text-ink">
                            {reference.role}
                          </p>
                          <div className="mt-[10px] flex flex-wrap items-center gap-[8px]">
                            <a
                              href={`mailto:${reference.email}`}
                              className="inline-flex max-w-full items-center gap-[6px] rounded-full border border-line bg-[rgba(255,253,248,0.86)] px-[12px] py-[6px] text-[0.76rem] font-semibold break-all text-sage-dark transition-[background,border-color,color] duration-180 ease-out hover:border-[rgba(122,38,56,0.24)] hover:bg-wine-soft hover:text-wine"
                            >
                              {reference.email}
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
