import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

import ArrowIcon from "../components/ArrowIcon"
import ExternalIcon from "../components/ExternalIcon"
import ScrollFade from "../components/ScrollFade"
import { activeResumeHref } from "../data/resume"
import { buttonPrimary, buttonSecondary, statusDot } from "../styles/ui"

export default function Hero() {
  const [portraitOpen, setPortraitOpen] = useState(false)
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!portraitOpen) {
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

    closeBtnRef.current?.focus({ preventScroll: true })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPortraitOpen(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      html.style.overflowY = prevHtmlOverflowY
      body.style.paddingRight = prevBodyPaddingRight
      window.removeEventListener("keydown", handleKeyDown)
      if (window.scrollY !== scrollY) {
        window.scrollTo({ top: scrollY, behavior: "instant" })
      }
    }
  }, [portraitOpen])

  return (
    <ScrollFade
      as="section"
      className="relative mx-auto max-w-[1200px] px-[28px] pt-[148px] pb-[96px] max-mobile:px-[20px] max-mobile:pt-[112px] max-mobile:pb-[68px]"
      id="top"
    >
      <div
        className="pointer-events-none absolute top-[100px] -left-[280px] -z-[1] h-[460px] w-[460px] rounded-full bg-sage-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[380px] -right-[290px] -z-[1] h-[390px] w-[390px] rounded-full bg-wine-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />

      <div className="grid grid-cols-[minmax(0,1.12fr)_minmax(340px,0.88fr)] items-center gap-[64px] max-tablet:mx-auto max-tablet:max-w-[660px] max-tablet:grid-cols-1 max-tablet:gap-[44px] max-mobile:gap-[38px]">
        <div className="min-w-0">
          <p className="m-0 mb-[20px] inline-flex items-center gap-[12px] text-[0.72rem] font-semibold tracking-[0.17em] text-wine uppercase max-mobile:mb-[14px]">
            <span className="h-[1.5px] w-[34px] bg-sage" aria-hidden="true" />
            Welcome to my journal
          </p>

          <h1 className="m-0 max-w-[740px] text-[clamp(3.75rem,6.4vw,6.2rem)] leading-[1.02] tracking-[-0.05em] text-wine max-mobile:text-[clamp(2.85rem,12.5vw,4.1rem)] max-mobile:break-words">
            I’m Adriaan
            <br />
            <em className="font-semibold text-sage-dark">M. Dimate</em>
          </h1>

          <p className="mt-[26px] mb-[34px] max-w-[590px] text-[1.08rem] leading-[1.72] text-muted max-mobile:mt-[20px] max-mobile:mb-[26px] max-mobile:text-[0.98rem] max-mobile:leading-[1.65]">
            A quality assurance engineer and SDET building thoughtful test
            suites and reliable systems that hold steady through turbulence
            using{" "}
            <strong className="font-semibold text-ink">
              Playwright, Cypress, Vitest, Node.js, React, Tanstack Start,
              ExpressJS, and PostgreSQL
            </strong>
            .
          </p>

          <div className="flex flex-wrap items-center gap-[12px] max-mobile:flex-col max-mobile:items-stretch max-mobile:gap-[10px]">
            <a href="#work" className={`${buttonPrimary} max-mobile:w-full`}>
              Explore my work <ArrowIcon />
            </a>
            <div className="flex flex-wrap gap-[12px] max-mobile:grid max-mobile:w-full max-mobile:grid-cols-2 max-mobile:gap-[10px]">
              <a
                href={activeResumeHref}
                target="_blank"
                rel="noreferrer"
                className={`${buttonSecondary} max-mobile:px-[14px] max-mobile:py-[12px] max-mobile:text-[0.84rem]`}
              >
                View resume <ExternalIcon />
              </a>
              <a
                href="#about"
                className={`${buttonSecondary} max-mobile:px-[14px] max-mobile:py-[12px] max-mobile:text-[0.84rem]`}
              >
                More about me
              </a>
            </div>
          </div>

          <dl
            className="mt-[38px] mb-0 grid max-w-[620px] grid-cols-[1.15fr_0.85fr] gap-x-[24px] gap-y-[18px] rounded-[20px] border border-line bg-[rgba(255,253,248,0.66)] px-[20px] py-[16px] max-mobile:mt-[28px] max-mobile:grid-cols-1 max-mobile:gap-[12px] max-mobile:px-[16px] max-mobile:py-[15px]"
            aria-label="Availability and location"
          >
            <div className="flex min-w-0 flex-col gap-[4px]">
              <dt className="text-[0.65rem] font-bold tracking-[0.15em] text-muted uppercase">
                Availability
              </dt>
              <dd className="m-0 inline-flex items-center gap-[8px] text-[0.86rem] leading-[1.4] font-semibold text-sage-dark">
                <span className={statusDot} aria-hidden="true" />
                Open for Junior QA / SWE / SDET Roles, Full-Time & OJT
              </dd>
            </div>
            <div className="flex min-w-0 flex-col gap-[4px] border-l border-line pl-[22px] max-mobile:border-t max-mobile:border-l-0 max-mobile:pt-[12px] max-mobile:pl-0">
              <dt className="text-[0.65rem] font-bold tracking-[0.15em] text-muted uppercase">
                Base
              </dt>
              <dd className="m-0 inline-flex items-center gap-[8px] text-[0.86rem] leading-[1.4] font-medium text-ink">
                Based in Olongapo City, Philippines
              </dd>
            </div>
          </dl>
        </div>

        <div
          className="relative flex items-center justify-center px-[10px] py-[14px] max-tablet:px-0 max-tablet:pt-[8px] max-tablet:pb-0"
          aria-label="Adriaan Dimate, software and QA"
        >
          <div className="relative w-[min(390px,100%)] max-tablet:w-[min(370px,92%)] max-mobile:w-[min(335px,92%)]">
            <div
              className="absolute inset-[6px_-4px_-8px_4px] z-0 -rotate-2 rounded-[28px] border border-[rgba(124,146,101,0.22)] bg-[linear-gradient(145deg,rgba(229,234,220,0.72),rgba(241,229,210,0.56))]"
              aria-hidden="true"
            />
            <div className="relative z-[1] w-full rotate-[2.5deg] rounded-[26px] border border-[rgba(255,255,255,0.94)] bg-paper p-[16px] shadow-[0_32px_76px_rgba(74,44,35,0.14)] max-mobile:rotate-[2deg] max-mobile:p-[13px]">
              <div className="flex items-center justify-between gap-[12px] px-[4px] pt-[2px] pb-[13px] text-[0.63rem] font-semibold tracking-[0.14em] text-muted uppercase">
                <span>Field note / 001</span>
                <span className="h-px flex-1 bg-line" aria-hidden="true" />
                <span>2026</span>
              </div>
              <button
                type="button"
                className="group relative flex h-[400px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[19px] border border-[rgba(70,62,49,0.08)] bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.7),transparent_28%),linear-gradient(145deg,var(--color-sage-soft),#b8c6a5)] p-0 outline-none focus-visible:shadow-[0_0_0_3px_var(--color-wine)] max-mobile:h-[330px]"
                onClick={() => setPortraitOpen(true)}
                aria-label="Open Adriaan M. Dimate portrait showcase"
              >
                <img
                  className="h-full w-full object-cover object-[center_24%] transition-transform duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-focus-visible:scale-[1.035]"
                  src="/image.png"
                  alt="Adriaan M. Dimate"
                />
                <span
                  className="pointer-events-none absolute right-[14px] bottom-[14px] inline-flex translate-y-[6px] items-center gap-[6px] rounded-full border border-[rgba(122,38,56,0.18)] bg-[rgba(255,253,248,0.92)] px-[13px] py-[6px] text-[0.7rem] font-semibold tracking-[0.06em] text-wine opacity-0 shadow-[0_10px_24px_rgba(41,41,37,0.16)] backdrop-blur-[10px] transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-mobile:translate-y-0 max-mobile:opacity-100"
                  aria-hidden="true"
                >
                  Inspect field note ✦
                </span>
              </button>
              <div className="flex flex-wrap items-end justify-between gap-[10px] px-[4px] pt-[15px] pb-[4px]">
                <div className="flex flex-col gap-[2px]">
                  <strong className="font-serif text-[1.24rem] leading-[1.15] text-wine">
                    Adriaan M. Dimate
                  </strong>
                  <span className="text-[0.66rem] font-semibold tracking-[0.11em] text-muted uppercase">
                    QA Engineer & SDET · Aviation
                  </span>
                </div>
                <em className="-rotate-2 rounded-full bg-sage-soft px-[11px] py-[4px] font-serif text-[0.8rem] text-sage-dark">
                  code meets cockpit
                </em>
              </div>
            </div>
          </div>
        </div>
      </div>

      {portraitOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="portrait-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portrait-modal-title"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setPortraitOpen(false)
              }
            }}
          >
            <div className="portrait-modal-frame glass">
              <span className="portrait-corner corner-tl" aria-hidden="true" />
              <span className="portrait-corner corner-tr" aria-hidden="true" />
              <span className="portrait-corner corner-bl" aria-hidden="true" />
              <span className="portrait-corner corner-br" aria-hidden="true" />

              <header className="portrait-modal-topbar">
                <div className="portrait-modal-stamps">
                  <span className="portrait-archive-pill">
                    Field Note / 001
                  </span>
                  <span className="portrait-archive-code">
                    PLATE · AMD-2026 · 14°49′N 120°17′E
                  </span>
                </div>
                <button
                  type="button"
                  className="case-close-btn"
                  onClick={() => setPortraitOpen(false)}
                  ref={closeBtnRef}
                  aria-label="Close portrait modal"
                >
                  Close <span aria-hidden="true">✕</span>
                </button>
              </header>

              <div className="portrait-modal-body">
                <div className="portrait-modal-showcase">
                  <div className="portrait-showcase-mat">
                    <span className="portrait-plate-tag">
                      ARCHIVAL PRINT · 01 / 01
                    </span>
                    <img
                      src="/image.png"
                      alt="Adriaan M. Dimate full portrait"
                      className="portrait-modal-image"
                    />
                  </div>
                </div>

                <div className="portrait-modal-dossier">
                  <p className="eyebrow">Personal Dossier · Flight & QA Log</p>
                  <h2 id="portrait-modal-title">Adriaan M. Dimate</h2>
                  <p className="portrait-dossier-quote">
                    “Whether designing an automated regression suite or reading
                    a flight chart, the same discipline applies: understand the
                    system, respect the details, and prepare for edge cases.”
                  </p>

                  <div className="portrait-dossier-badges">
                    <span className="dossier-badge wine">
                      QA Engineer & SDET
                    </span>
                    <span className="dossier-badge sage">
                      BS Computer Science
                    </span>
                    <span className="dossier-badge sand">
                      Future Commercial Pilot
                    </span>
                  </div>

                  <dl className="portrait-spec-list">
                    <div className="portrait-spec-row">
                      <dt>01 · Test & Automation Craft</dt>
                      <dd>
                        Playwright, Cypress, Vitest — deterministic E2E,
                        security, and regression gates.
                      </dd>
                    </div>
                    <div className="portrait-spec-row">
                      <dt>02 · Engineering Stack</dt>
                      <dd>
                        React, TypeScript, Node.js, PHP, and SQL — built to hold
                        steady through turbulence.
                      </dd>
                    </div>
                    <div className="portrait-spec-row">
                      <dt>03 · Flight Status</dt>
                      <dd className="spec-cleared">
                        <span className="status-dot" aria-hidden="true" />
                        Cleared for Junior QA / SDET Roles (Full-Time & OJT)
                      </dd>
                    </div>
                  </dl>

                  <footer className="portrait-dossier-footer">
                    <span>Olongapo City, Philippines</span>
                    <em>Adriaan’s Journal · 2026 Edition</em>
                  </footer>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </ScrollFade>
  )
}
