import { useCallback, useEffect, useId, useState } from "react"

import ExternalIcon from "./ExternalIcon"
import { githubContributionsFallback } from "../data/github-contributions-fallback"
import {
  formatContributionDate,
  getAvailableContributionYears,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  type ContributionDay,
  type ContributionLevel,
  type ContributionYearOption,
  type GitHubContributionsData,
} from "../lib/github-contributions"
import { statusDot } from "../styles/ui"

const LEVEL_STYLES: Record<ContributionLevel, string> = {
  0: "bg-[#efeae0] border-[rgba(70,62,49,0.09)]",
  1: "bg-[#9be9a8] border-[rgba(27,31,35,0.07)]",
  2: "bg-[#40c463] border-[rgba(27,31,35,0.07)]",
  3: "bg-[#30a14e] border-[rgba(27,31,35,0.08)]",
  4: "bg-[#216e39] border-[rgba(27,31,35,0.1)]",
}

const WEEKDAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""] as const

type DataSourceState = "loading" | "live" | "snapshot" | "error"

function formatContributionCountLabel(day: ContributionDay): string {
  const unit = day.count === 1 ? "contribution" : "contributions"
  return `${day.count.toLocaleString("en-US")} ${unit} on ${formatContributionDate(day.date)}`
}

function getMostRecentActiveDay(
  data: GitHubContributionsData,
): ContributionDay | null {
  for (let w = data.weeks.length - 1; w >= 0; w -= 1) {
    const days = data.weeks[w].days
    for (let d = days.length - 1; d >= 0; d -= 1) {
      const cell = days[d]
      if (cell && cell.count > 0) {
        return cell
      }
    }
  }
  return null
}

export interface GitHubContributionsProps {
  initialData?: GitHubContributionsData
  apiPath?: string
}

export default function GitHubContributions({
  initialData = githubContributionsFallback,
  apiPath = "/api/github-contributions",
}: GitHubContributionsProps) {
  const headingId = useId()
  const years = getAvailableContributionYears()
  const [selectedYear, setSelectedYear] =
    useState<ContributionYearOption>("last")
  const [data, setData] = useState<GitHubContributionsData>(initialData)
  const [sourceState, setSourceState] = useState<DataSourceState>("loading")
  const [inspectedDay, setInspectedDay] = useState<ContributionDay | null>(() =>
    getMostRecentActiveDay(initialData),
  )
  const [retryToken, setRetryToken] = useState(0)

  const loadContributions = useCallback(
    async (year: ContributionYearOption, signal: AbortSignal) => {
      setSourceState("loading")
      const query = year === "last" ? "last" : String(year)

      try {
        if (typeof fetch !== "function") {
          throw new Error("Fetch API unavailable")
        }

        const response = await fetch(
          `${apiPath}?year=${encodeURIComponent(query)}`,
          {
            signal,
            headers: { Accept: "application/json" },
          },
        )

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const payload = (await response.json()) as GitHubContributionsData
        if (!payload || !Array.isArray(payload.weeks)) {
          throw new Error("Malformed contributions payload")
        }

        if (signal.aborted) return
        setData(payload)
        setInspectedDay(getMostRecentActiveDay(payload))
        setSourceState("live")
      } catch {
        if (signal.aborted) return
        if (year === "last") {
          setData(initialData)
          setInspectedDay(getMostRecentActiveDay(initialData))
          setSourceState("snapshot")
        } else {
          setSourceState("error")
        }
      }
    },
    [apiPath, initialData],
  )

  useEffect(() => {
    const controller = new AbortController()
    void loadContributions(selectedYear, controller.signal)
    return () => {
      controller.abort()
    }
  }, [loadContributions, selectedYear, retryToken])

  const periodLabel =
    data.year === "last" ? "in the last year" : `in ${data.year}`

  return (
    <section
      aria-labelledby={headingId}
      className="mt-[64px] rounded-[26px] border border-line bg-[rgba(255,253,248,0.88)] p-[32px] shadow-[0_20px_60px_rgba(71,52,41,0.06)] max-mobile:mt-[48px] max-mobile:rounded-[22px] max-mobile:p-[20px]"
    >
      <div className="flex flex-wrap items-start justify-between gap-[18px]">
        <div>
          <div className="mb-[8px] flex flex-wrap items-center gap-[10px]">
            <span className="text-[0.68rem] font-semibold tracking-[0.14em] text-wine uppercase">
              GitHub activity
            </span>
            {sourceState === "live" && (
              <span className="inline-flex items-center gap-[6px] rounded-full bg-sage-soft px-[10px] py-[3px] text-[0.66rem] font-semibold text-sage-dark">
                <span className={statusDot} aria-hidden="true" />
                Live from GitHub
              </span>
            )}
            {sourceState === "loading" && (
              <span className="inline-flex items-center rounded-full border border-line bg-cream px-[10px] py-[3px] text-[0.66rem] font-medium text-muted">
                Syncing GitHub…
              </span>
            )}
            {sourceState === "snapshot" && (
              <span className="inline-flex items-center gap-[6px] rounded-full border border-line bg-sand-soft px-[10px] py-[3px] text-[0.66rem] font-semibold text-[#7c542d]">
                Cached snapshot
                <button
                  type="button"
                  onClick={() => setRetryToken((prev) => prev + 1)}
                  className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-wine underline underline-offset-2"
                >
                  Retry
                </button>
              </span>
            )}
            {sourceState === "error" && (
              <span className="inline-flex items-center gap-[6px] rounded-full border border-[rgba(122,38,56,0.2)] bg-wine-soft px-[10px] py-[3px] text-[0.66rem] font-semibold text-wine">
                Unable to load {String(selectedYear)}
                <button
                  type="button"
                  onClick={() => setRetryToken((prev) => prev + 1)}
                  className="cursor-pointer border-0 bg-transparent p-0 font-semibold underline underline-offset-2"
                >
                  Retry
                </button>
              </span>
            )}
          </div>

          <h3
            id={headingId}
            className="m-0 flex flex-wrap items-baseline gap-x-[10px] gap-y-[4px] font-serif text-[1.7rem] leading-[1.2] text-wine max-mobile:text-[1.4rem]"
          >
            <span>
              {data.totalContributions.toLocaleString("en-US")} contributions
            </span>
            <span className="font-sans text-[0.92rem] font-normal text-muted">
              {periodLabel}
            </span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-[10px]">
          <div
            className="flex flex-wrap items-center gap-[6px]"
            role="group"
            aria-label="Contribution calendar period"
          >
            {years.map((yearOption) => {
              const active = selectedYear === yearOption
              return (
                <button
                  key={String(yearOption)}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedYear(yearOption)}
                  className={`cursor-pointer rounded-full border px-[12px] py-[5px] text-[0.74rem] font-semibold transition-colors duration-150 ${
                    active
                      ? "border-transparent bg-wine text-white"
                      : "border-line bg-cream text-muted hover:border-[rgba(122,38,56,0.28)] hover:text-wine"
                  }`}
                >
                  {yearOption === "last" ? "Last 12m" : yearOption}
                </button>
              )
            })}
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[6px] rounded-full border border-line bg-cream px-[12px] py-[5px] text-[0.74rem] font-semibold text-ink transition-colors duration-150 hover:border-[rgba(122,38,56,0.28)] hover:text-wine"
          >
            @{GITHUB_USERNAME} <ExternalIcon />
          </a>
        </div>
      </div>

      <dl className="mt-[18px] mb-[22px] grid grid-cols-3 gap-[12px] border-y border-line py-[14px] max-mobile:grid-cols-1 max-mobile:gap-[10px]">
        <div className="flex items-baseline justify-between gap-[8px] border-r border-line pr-[12px] max-mobile:border-r-0 max-mobile:pr-0">
          <dt className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
            Active days
          </dt>
          <dd className="m-0 font-serif text-[1.15rem] font-bold text-ink tabular-nums">
            {data.activeDays} days
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-[8px] border-r border-line pr-[12px] max-mobile:border-r-0 max-mobile:pr-0">
          <dt className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
            Longest streak
          </dt>
          <dd className="m-0 font-serif text-[1.15rem] font-bold text-ink tabular-nums">
            {data.longestStreak} days
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-[8px]">
          <dt className="text-[0.68rem] font-semibold tracking-[0.12em] text-muted uppercase">
            {data.year === "last" ? "Current streak" : "Range"}
          </dt>
          <dd className="m-0 font-serif text-[1.15rem] font-bold text-sage-dark tabular-nums">
            {data.year === "last"
              ? `${data.currentStreak} days`
              : `${data.from.slice(0, 4)}`}
          </dd>
        </div>
      </dl>

      <div className="-mx-[8px] max-[899px]:overflow-x-auto">
        <div className="min-w-[680px] px-[8px] pt-[2px] pb-[8px]">
          <div
            className="mb-[6px] grid items-end gap-[3px]"
            style={{
              gridTemplateColumns: `28px repeat(${data.weeks.length}, minmax(0, 1fr))`,
            }}
            aria-hidden="true"
          >
            <span />
            {data.months.map((month) => (
              <span
                key={`${month.label}-${month.weekIndex}`}
                className="text-[0.66rem] font-medium whitespace-nowrap text-muted"
                style={{ gridColumnStart: month.weekIndex + 2 }}
              >
                {month.label}
              </span>
            ))}
          </div>

          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `28px repeat(${data.weeks.length}, minmax(0, 1fr))`,
            }}
            role="region"
            aria-label={`GitHub contributions calendar for ${GITHUB_USERNAME}`}
          >
            <div
              className="grid grid-rows-7 gap-[3px] pr-[4px]"
              aria-hidden="true"
            >
              {WEEKDAY_LABELS.map((label, rowIndex) => (
                <span
                  key={rowIndex}
                  className="flex items-center text-[0.62rem] leading-none text-muted"
                >
                  {label}
                </span>
              ))}
            </div>

            {data.weeks.map((week, weekIndex) => (
              <div
                key={`week-${weekIndex}`}
                className="grid grid-rows-7 gap-[3px]"
              >
                {week.days.map((day, dayIndex) => {
                  if (!day) {
                    return (
                      <span
                        key={`empty-${weekIndex}-${dayIndex}`}
                        className="aspect-square w-full"
                        aria-hidden="true"
                      />
                    )
                  }

                  const label = formatContributionCountLabel(day)
                  const isInspected = inspectedDay?.date === day.date

                  return (
                    <button
                      key={day.date}
                      type="button"
                      data-date={day.date}
                      data-level={day.level}
                      aria-label={label}
                      title={label}
                      onMouseEnter={() => setInspectedDay(day)}
                      onFocus={() => setInspectedDay(day)}
                      onClick={() => setInspectedDay(day)}
                      className={`relative aspect-square w-full cursor-pointer rounded-[3px] border p-0 transition-transform duration-100 outline-none hover:z-10 hover:scale-125 focus-visible:z-10 focus-visible:scale-125 focus-visible:ring-2 focus-visible:ring-wine ${
                        LEVEL_STYLES[day.level]
                      }${isInspected ? " ring-1 ring-ink/50" : ""}`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-[14px] flex flex-wrap items-center justify-between gap-[12px] text-[0.74rem] text-muted">
        <p className="m-0 font-medium text-ink" aria-live="polite">
          {inspectedDay
            ? formatContributionCountLabel(inspectedDay)
            : "Hover or focus any square to inspect daily contributions."}
        </p>

        <div className="flex items-center gap-[6px]">
          <span className="text-[0.68rem]">Less</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              aria-hidden="true"
              className={`inline-block h-[11px] w-[11px] rounded-[2.5px] border ${LEVEL_STYLES[level]}`}
            />
          ))}
          <span className="text-[0.68rem]">More</span>
        </div>
      </div>
    </section>
  )
}
