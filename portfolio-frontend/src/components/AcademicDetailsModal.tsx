import { type KeyboardEvent, useRef, useState } from "react"
import { createPortal } from "react-dom"

import { courseCertifications } from "../data/academic/course-certifications"
import { useDialogEffects } from "../lib/use-dialog-effects"
import { caseCloseButton, eyebrowBase } from "../styles/ui"

type AcademicDetailsTab = "certifications" | "references"

const tabs: AcademicDetailsTab[] = ["certifications", "references"]

const tabLabels: Record<AcademicDetailsTab, string> = {
  certifications: "Course certifications",
  references: "Character references",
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
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const tabRefs = useRef<Record<AcademicDetailsTab, HTMLButtonElement | null>>({
    certifications: null,
    references: null,
  })

  useDialogEffects({
    isOpen: open,
    onClose,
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

  return createPortal(
    <div
      className="fixed inset-0 z-[105] flex animate-[case-backdrop-in_220ms_ease_forwards] items-center justify-center overscroll-contain bg-[rgba(34,28,25,0.58)] p-[20px] backdrop-blur-[12px] max-mobile:items-end max-mobile:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="academic-details-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="relative flex max-h-[min(86vh,760px)] w-full max-w-[680px] animate-[portrait-modal-in_260ms_cubic-bezier(0.22,1,0.36,1)_forwards] flex-col overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.94)] bg-[radial-gradient(circle_at_12%_14%,rgba(229,234,220,0.58),transparent_34%),linear-gradient(160deg,var(--color-paper),var(--color-cream))] shadow-[0_36px_96px_rgba(34,20,16,0.34),inset_0_0_0_1px_rgba(122,38,56,0.08)] max-mobile:max-h-[90vh] max-mobile:rounded-[28px_28px_0_0]">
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
            onClick={onClose}
            ref={closeButtonRef}
            aria-label="Close academic details"
          >
            Close <span aria-hidden="true">✕</span>
          </button>
        </header>

        <div className="min-h-0 overflow-y-auto px-[28px] py-[24px] max-mobile:px-[20px] max-mobile:py-[20px]">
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
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 font-serif text-[1.22rem] leading-[1.4] text-ink">
                  Details coming soon.
                </p>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
