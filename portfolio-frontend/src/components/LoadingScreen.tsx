import { useEffect, useState } from "react"

import { glassSurface } from "../styles/ui"

type StepIcon = "resume" | "photo" | "intro" | "stack" | "experience" | "polish"

interface ThinkingStep {
  id: string
  label: string
  detail: string
  durationLabel: string
  startMs: number
  endMs: number
  icon: StepIcon
}

export const THINKING_STEPS: ThinkingStep[] = [
  {
    id: "resume",
    label: "Reading the resume",
    detail: "Parsing QA & SDET credentials",
    durationLabel: "0.4s",
    startMs: 0,
    endMs: 420,
    icon: "resume",
  },
  {
    id: "photo",
    label: "Placing the field note portrait",
    detail: "Framing Field note / 001",
    durationLabel: "0.4s",
    startMs: 420,
    endMs: 850,
    icon: "photo",
  },
  {
    id: "intro",
    label: "Writing the journal intro",
    detail: "Drafting headline & cockpit motto",
    durationLabel: "0.4s",
    startMs: 850,
    endMs: 1280,
    icon: "intro",
  },
  {
    id: "stack",
    label: "Checking the test & dev stack",
    detail: "Playwright, Cypress, Vitest, React",
    durationLabel: "0.4s",
    startMs: 1280,
    endMs: 1700,
    icon: "stack",
  },
  {
    id: "experience",
    label: "Tuning projects & experience",
    detail: "Indexing QA & engineering archives",
    durationLabel: "0.4s",
    startMs: 1700,
    endMs: 2100,
    icon: "experience",
  },
  {
    id: "polish",
    label: "Polishing the pixels",
    detail: "Ready for takeoff",
    durationLabel: "0.3s",
    startMs: 2100,
    endMs: 2400,
    icon: "polish",
  },
]

const TOTAL_THINKING_MS = 2400
let hasCompletedInitialLoad = false

function StepGlyph({ icon }: { icon: StepIcon }) {
  const iconClass = "h-[16px] w-[16px]"
  switch (icon) {
    case "resume":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    case "photo":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      )
    case "intro":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      )
    case "stack":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      )
    case "experience":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      )
    case "polish":
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          className={iconClass}
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
  }
}

export function LoadingScreen({
  isExiting = false,
  elapsedMs = 1350,
}: {
  isExiting?: boolean
  elapsedMs?: number
}) {
  const clampedMs = Math.min(TOTAL_THINKING_MS, Math.max(0, elapsedMs))
  const isCompleted = isExiting || clampedMs >= TOTAL_THINKING_MS
  const secondsDisplay = (clampedMs / 1000).toFixed(1)
  const progressPercent = Math.min(
    100,
    Math.round((clampedMs / TOTAL_THINKING_MS) * 100),
  )

  const activeStep =
    THINKING_STEPS.find(
      (step) => clampedMs >= step.startMs && clampedMs < step.endMs,
    ) ?? THINKING_STEPS[THINKING_STEPS.length - 1]

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden overscroll-none touch-none bg-cream bg-[radial-gradient(circle_at_18%_24%,rgba(229,234,220,0.55),transparent_32%),radial-gradient(circle_at_82%_76%,rgba(241,225,226,0.5),transparent_32%)] p-[24px] transition-[opacity,visibility] duration-[360ms] ease-out max-mobile:p-[12px] ${
        isExiting
          ? "pointer-events-none invisible opacity-0"
          : "visible opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      data-loading-lock=""
    >
      <div className="flex w-full max-w-[560px] flex-col gap-[18px] max-mobile:max-h-full max-mobile:gap-[10px]">
        <div className="flex flex-col items-end gap-[8px] max-mobile:gap-[5px]">
          <span className="pr-[6px] text-[0.78rem] font-semibold tracking-[0.14em] text-muted uppercase max-mobile:text-[0.68rem]">
            Visitor · Prompt
          </span>
          <div className="max-w-[92%] rounded-[22px_22px_6px_22px] bg-wine px-[20px] py-[14px] text-[1.02rem] leading-[1.5] font-medium text-paper shadow-[0_14px_32px_rgba(122,38,56,0.18)] max-mobile:max-w-[96%] max-mobile:px-[14px] max-mobile:py-[9px] max-mobile:text-[0.84rem] max-mobile:leading-[1.4]">
            Introduce Adriaan M. Dimate and assemble his QA &amp; SDET journal.
          </div>
        </div>

        <div
          className={`${glassSurface} flex flex-col gap-[18px] rounded-[28px] px-[26px] py-[24px] max-mobile:gap-[10px] max-mobile:rounded-[20px] max-mobile:p-[14px]`}
        >
          <div className="flex flex-wrap items-center justify-between gap-[14px] max-mobile:flex-nowrap max-mobile:gap-[8px]">
            <div className="flex min-w-0 items-center gap-[12px] max-mobile:gap-[9px]">
              <span
                className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[14px] border border-[rgba(122,38,56,0.16)] bg-wine-soft text-wine max-mobile:h-[36px] max-mobile:w-[36px] max-mobile:rounded-[11px]"
                aria-hidden="true"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="h-[22px] w-[22px] max-mobile:h-[18px] max-mobile:w-[18px]"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                  <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z" />
                </svg>
              </span>
              <div className="flex min-w-0 flex-col gap-[3px] max-mobile:gap-[1px]">
                <span className="font-serif text-[1.45rem] leading-[1.15] font-bold tracking-[-0.02em] text-wine max-mobile:truncate max-mobile:text-[1.08rem]">
                  Adriaan’s Journal
                </span>{" "}
                <span className="text-[0.78rem] font-semibold tracking-[0.12em] text-muted uppercase max-mobile:truncate max-mobile:text-[0.64rem] max-mobile:tracking-[0.09em]">
                  Field Agent · v2.6
                </span>
              </div>
            </div>
            <span className="m-0 inline-flex shrink-0 items-center gap-[8px] rounded-full bg-sage-soft px-[14px] py-[7px] text-[0.76rem] font-semibold tracking-[0.13em] text-sage-dark uppercase max-mobile:gap-[6px] max-mobile:px-[10px] max-mobile:py-[5px] max-mobile:text-[0.64rem] max-mobile:tracking-[0.09em]">
              <span
                className={`h-[8px] w-[8px] rounded-full max-mobile:h-[6px] max-mobile:w-[6px] ${
                  isCompleted
                    ? "bg-sage-dark"
                    : "animate-[loading-pulse_1.2s_ease-in-out_infinite] bg-sage"
                }`}
                aria-hidden="true"
              />
              {isCompleted ? "Ready" : "Reasoning"}
            </span>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-line bg-[rgba(251,248,241,0.85)] px-[18px] py-[16px] max-mobile:rounded-[16px] max-mobile:px-[12px] max-mobile:py-[10px]">
            <div className="mb-[14px] flex items-center justify-between border-b border-line pb-[12px] max-mobile:mb-[8px] max-mobile:pb-[7px]">
              <div className="inline-flex items-center gap-[10px] max-mobile:gap-[7px]">
                <span
                  className={`inline-flex ${
                    isCompleted
                      ? "text-sage-dark"
                      : "animate-[loading-pulse_1.4s_ease-in-out_infinite] text-wine"
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    className="h-[18px] w-[18px] max-mobile:h-[15px] max-mobile:w-[15px]"
                    aria-hidden="true"
                  >
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                  </svg>
                </span>
                <span className="text-[1.02rem] font-semibold tracking-[-0.01em] text-ink tabular-nums max-mobile:text-[0.88rem]">
                  {isCompleted
                    ? "Thought for 2.4s"
                    : `Thinking ${secondsDisplay}s`}
                </span>
              </div>
              <span className="inline-flex text-muted" aria-hidden="true">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px] max-mobile:h-[15px] max-mobile:w-[15px]"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </div>

            <ol
              className="m-0 flex list-none flex-col gap-[8px] p-0 max-mobile:gap-[4px]"
              aria-label="AI reasoning steps"
            >
              {THINKING_STEPS.map((step) => {
                const isDone = isCompleted || clampedMs >= step.endMs
                const isActive =
                  !isDone && clampedMs >= step.startMs && clampedMs < step.endMs

                return (
                  <li
                    key={step.id}
                    className={`grid grid-cols-[22px_20px_minmax(0,1fr)_auto] items-center gap-[10px] rounded-[12px] px-[8px] py-[6px] text-[0.96rem] leading-[1.4] transition-[background,color,opacity] duration-180 ease-out max-mobile:grid-cols-[18px_16px_minmax(0,1fr)_auto] max-mobile:gap-[6px] max-mobile:rounded-[9px] max-mobile:px-[4px] max-mobile:py-[3px] max-mobile:text-[0.8rem] max-mobile:leading-[1.3] ${
                      isDone
                        ? "font-medium text-ink opacity-[0.94]"
                        : isActive
                          ? "bg-[rgba(241,225,226,0.55)] font-semibold text-wine opacity-100"
                          : "text-muted opacity-[0.65]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-[22px] w-[22px] items-center justify-center max-mobile:h-[18px] max-mobile:w-[18px] ${
                        isDone ? "rounded-full bg-sage-soft" : ""
                      }`}
                      aria-hidden="true"
                    >
                      {isDone ? (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          className="h-[14px] w-[14px] text-sage-dark [stroke-width:2.5] max-mobile:h-[12px] max-mobile:w-[12px]"
                          aria-hidden="true"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : isActive ? (
                        <span className="block h-[15px] w-[15px] animate-[loading-spin_0.85s_linear_infinite] rounded-full border-2 border-[rgba(122,38,56,0.24)] border-t-wine max-mobile:h-[13px] max-mobile:w-[13px]" />
                      ) : (
                        <span className="block h-[6px] w-[6px] rounded-full bg-[rgba(112,109,101,0.38)] max-mobile:h-[5px] max-mobile:w-[5px]" />
                      )}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center ${
                        isActive
                          ? "text-wine"
                          : isDone
                            ? "text-sage-dark"
                            : "text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      <StepGlyph icon={step.icon} />
                    </span>
                    <span className="truncate">{step.label}</span>{" "}
                    <span
                      className={`rounded-full border px-[9px] py-[2px] text-[0.82rem] font-semibold tabular-nums max-mobile:px-[7px] max-mobile:py-[1px] max-mobile:text-[0.72rem] ${
                        isActive
                          ? "border-[rgba(122,38,56,0.22)] bg-paper text-wine"
                          : "border-line bg-[rgba(255,253,248,0.8)] text-muted"
                      }`}
                    >
                      {isDone
                        ? step.durationLabel
                        : isActive
                          ? `${Math.max(0.1, (clampedMs - step.startMs) / 1000).toFixed(1)}s`
                          : "—"}
                    </span>
                  </li>
                )
              })}
            </ol>
          </div>

          <div
            className="flex min-h-[46px] items-center gap-[10px] rounded-[14px] border border-line bg-paper px-[16px] py-[10px] text-[0.96rem] text-muted max-mobile:min-h-[36px] max-mobile:gap-[8px] max-mobile:rounded-[12px] max-mobile:px-[10px] max-mobile:py-[7px] max-mobile:text-[0.8rem]"
            aria-hidden="true"
          >
            <span className="font-serif text-[1.1rem] font-bold text-wine italic max-mobile:text-[0.95rem]">
              &gt;
            </span>{" "}
            <span className="truncate font-medium text-ink">
              {isCompleted
                ? "Journal ready — opening Adriaan’s portfolio..."
                : activeStep.detail}
            </span>
            <span className="inline-block h-[16px] w-[2.5px] shrink-0 animate-[loading-blink_0.9s_steps(2,start)_infinite] rounded-[1px] bg-wine max-mobile:h-[13px] max-mobile:w-[2px]" />
          </div>

          <div
            className="relative h-[5px] w-full overflow-hidden rounded-full bg-line max-mobile:h-[4px]"
            aria-hidden="true"
          >
            <div
              className={`h-full rounded-full bg-[linear-gradient(90deg,var(--color-sage),var(--color-wine))] transition-[width] duration-120 ease-linear ${
                isCompleted ? "w-full" : "w-[24%]"
              }`}
              style={{ width: isCompleted ? "100%" : `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export function AppLoadingGate() {
  const [stage, setStage] = useState<"loading" | "exiting" | "hidden">(() =>
    hasCompletedInitialLoad ? "hidden" : "loading",
  )
  const [elapsedMs, setElapsedMs] = useState(0)
  const isLocked = stage !== "hidden"

  useEffect(() => {
    if (!isLocked) {
      return
    }

    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - html.clientWidth

    html.style.overflow = "hidden"
    body.style.overflow = "hidden"
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
    }
  }, [isLocked])

  useEffect(() => {
    if (hasCompletedInitialLoad) {
      setStage("hidden")
      return
    }

    let isCancelled = false
    let hasFinished = false
    let remainingTimer: number | undefined
    let fadeOutTimer: number | undefined
    let fallbackTimer: number | undefined
    const minDisplayMs = TOTAL_THINKING_MS
    const fadeOutMs = 360
    const maxWaitMs = 3200
    const startTime = performance.now()

    const tickInterval = window.setInterval(() => {
      if (isCancelled) return
      const now = performance.now()
      const nextElapsed = Math.min(TOTAL_THINKING_MS, now - startTime)
      setElapsedMs(nextElapsed)
      if (nextElapsed >= TOTAL_THINKING_MS) {
        window.clearInterval(tickInterval)
      }
    }, 60)

    const finishLoading = () => {
      if (isCancelled || hasFinished) return
      hasFinished = true
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer)
      }
      const elapsed = performance.now() - startTime
      const remaining = Math.max(0, minDisplayMs - elapsed)

      remainingTimer = window.setTimeout(() => {
        if (isCancelled) return
        hasCompletedInitialLoad = true
        setElapsedMs(TOTAL_THINKING_MS)
        setStage("exiting")
        fadeOutTimer = window.setTimeout(() => {
          if (isCancelled) return
          setStage("hidden")
        }, fadeOutMs)
      }, remaining)
    }

    const onWindowReady = () => {
      if (document.fonts?.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 400)),
        ]).then(finishLoading)
      } else {
        finishLoading()
      }
    }

    fallbackTimer = window.setTimeout(finishLoading, maxWaitMs)

    if (document.readyState === "complete") {
      onWindowReady()
    } else {
      window.addEventListener("load", onWindowReady, { once: true })
    }

    return () => {
      isCancelled = true
      window.clearInterval(tickInterval)
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer)
      if (remainingTimer !== undefined) window.clearTimeout(remainingTimer)
      if (fadeOutTimer !== undefined) window.clearTimeout(fadeOutTimer)
      window.removeEventListener("load", onWindowReady)
    }
  }, [])

  if (stage === "hidden") {
    return null
  }

  return <LoadingScreen isExiting={stage === "exiting"} elapsedMs={elapsedMs} />
}

export default LoadingScreen
