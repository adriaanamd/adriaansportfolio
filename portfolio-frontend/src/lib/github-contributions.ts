export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export type ContributionYearOption = "last" | number

export interface ContributionDay {
  date: string
  count: number
  level: ContributionLevel
}

export interface ContributionWeek {
  days: Array<ContributionDay | null>
}

export interface ContributionMonthLabel {
  label: string
  weekIndex: number
}

export interface GitHubContributionsData {
  username: string
  year: ContributionYearOption
  totalContributions: number
  activeDays: number
  longestStreak: number
  currentStreak: number
  from: string
  to: string
  weeks: ContributionWeek[]
  months: ContributionMonthLabel[]
  fetchedAt: string
}

export const GITHUB_USERNAME = "adriaanamd"
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`
export const GITHUB_MIN_CONTRIBUTION_YEAR = 2022
export const GITHUB_DISPLAY_START_YEAR = 2023

const MONTH_SHORT_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const

const WEEKDAY_SHORT_NAMES = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const

export function getAvailableContributionYears(
  currentYear = new Date().getUTCFullYear(),
): ContributionYearOption[] {
  const years: ContributionYearOption[] = ["last"]
  for (
    let year = Math.max(currentYear, GITHUB_DISPLAY_START_YEAR);
    year >= GITHUB_DISPLAY_START_YEAR;
    year -= 1
  ) {
    years.push(year)
  }
  return years
}

export function parseContributionYearParam(
  raw: string | null | undefined,
  currentYear = new Date().getUTCFullYear(),
): ContributionYearOption | null {
  if (raw == null || raw === "" || raw === "last") {
    return "last"
  }

  if (!/^\d{4}$/.test(raw)) {
    return null
  }

  const parsed = Number(raw)
  if (parsed < GITHUB_MIN_CONTRIBUTION_YEAR || parsed > currentYear) {
    return null
  }

  return parsed
}

export function buildGitHubContributionsUrl(
  username: string,
  year: ContributionYearOption,
): string {
  const encodedUser = encodeURIComponent(username)
  const baseUrl = `https://github.com/users/${encodedUser}/contributions`
  if (year === "last") {
    return baseUrl
  }
  return `${baseUrl}?from=${year}-01-01&to=${year}-12-31`
}

function getAttributeValue(attrs: string, name: string): string | undefined {
  const pattern = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, "i")
  const match = attrs.match(pattern)
  return match?.[1] ?? match?.[2]
}

function clampContributionLevel(rawLevel: number): ContributionLevel {
  if (!Number.isFinite(rawLevel) || rawLevel <= 0) return 0
  if (rawLevel >= 4) return 4
  return Math.round(rawLevel) as ContributionLevel
}

function parseUtcDateParts(
  dateIso: string,
): {
  year: number
  month: number
  day: number
  weekday: number
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso)
  if (!match) {
    throw new Error(`Invalid ISO contribution date: ${dateIso}`)
  }

  const year = Number(match[1])
  const month = Number(match[2]) - 1
  const day = Number(match[3])
  const utcDate = new Date(Date.UTC(year, month, day))

  return {
    year,
    month,
    day,
    weekday: utcDate.getUTCDay(),
  }
}

export function formatContributionDate(dateIso: string): string {
  const { year, month, day, weekday } = parseUtcDateParts(dateIso)
  return `${WEEKDAY_SHORT_NAMES[weekday]}, ${MONTH_SHORT_NAMES[month]} ${day}, ${year}`
}

interface StreakStats {
  activeDays: number
  longestStreak: number
  currentStreak: number
}

function computeStreaks(
  days: ContributionDay[],
  year: ContributionYearOption,
): StreakStats {
  let activeDays = 0
  let longestStreak = 0
  let running = 0

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1
      running += 1
      if (running > longestStreak) {
        longestStreak = running
      }
    } else {
      running = 0
    }
  }

  let currentStreak = 0
  if (days.length > 0) {
    let idx = days.length - 1
    if (year === "last" && days[idx].count === 0 && idx > 0) {
      idx -= 1
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStreak += 1
      idx -= 1
    }
  }

  return { activeDays, longestStreak, currentStreak }
}

function buildCalendarWeeksAndMonths(
  days: ContributionDay[],
): {
  weeks: ContributionWeek[]
  months: ContributionMonthLabel[]
} {
  if (days.length === 0) {
    return { weeks: [], months: [] }
  }

  const weeks: ContributionWeek[] = []
  let currentWeek: Array<ContributionDay | null> = Array(7).fill(null)

  for (const day of days) {
    const { weekday } = parseUtcDateParts(day.date)
    if (weekday === 0 && currentWeek.some((cell) => cell !== null)) {
      weeks.push({ days: currentWeek })
      currentWeek = Array(7).fill(null)
    }
    currentWeek[weekday] = day
  }

  if (currentWeek.some((cell) => cell !== null)) {
    weeks.push({ days: currentWeek })
  }

  const months: ContributionMonthLabel[] = []
  let lastMonthKey = ""

  for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
    const weekDays = weeks[weekIndex].days.filter(
      (cell): cell is ContributionDay => cell !== null,
    )
    if (weekDays.length === 0) continue

    const firstDayOfMonth = weekDays.find((cell) => cell.date.endsWith("-01"))
    const anchorDay = firstDayOfMonth ?? (weekIndex === 0 ? weekDays[0] : null)
    if (!anchorDay) continue

    const { year, month } = parseUtcDateParts(anchorDay.date)
    const monthKey = `${year}-${month}`
    if (monthKey === lastMonthKey) continue

    // Skip cramped label at week 0 if the very next week starts a new month
    if (
      months.length === 1 &&
      weekIndex - months[0].weekIndex < 2 &&
      months[0].weekIndex === 0
    ) {
      months[0] = { label: MONTH_SHORT_NAMES[month], weekIndex }
    } else {
      months.push({ label: MONTH_SHORT_NAMES[month], weekIndex })
    }
    lastMonthKey = monthKey
  }

  return { weeks, months }
}

export function buildContributionsDataFromDays(
  days: ContributionDay[],
  options?: {
    username?: string
    year?: ContributionYearOption
    totalContributions?: number
    from?: string
    to?: string
    fetchedAt?: string
  },
): GitHubContributionsData {
  if (days.length === 0) {
    throw new Error("Cannot build contribution calendar without day entries")
  }

  const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date))
  const year = options?.year ?? "last"
  const computedTotal = sortedDays.reduce((sum, day) => sum + day.count, 0)
  const totalContributions = options?.totalContributions ?? computedTotal
  const { activeDays, longestStreak, currentStreak } = computeStreaks(
    sortedDays,
    year,
  )
  const { weeks, months } = buildCalendarWeeksAndMonths(sortedDays)

  return {
    username: options?.username ?? GITHUB_USERNAME,
    year,
    totalContributions,
    activeDays,
    longestStreak,
    currentStreak,
    from: options?.from ?? sortedDays[0].date,
    to: options?.to ?? sortedDays[sortedDays.length - 1].date,
    weeks,
    months,
    fetchedAt: options?.fetchedAt ?? new Date().toISOString(),
  }
}

export function parseGitHubContributionsHtml(
  html: string,
  options?: {
    username?: string
    year?: ContributionYearOption
    fetchedAt?: string
  },
): GitHubContributionsData {
  const tooltipCounts = new Map<string, number>()

  for (const match of html.matchAll(
    /<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/gi,
  )) {
    const targetId = getAttributeValue(match[1], "for")
    if (!targetId) continue
    const text = match[2].trim()
    const countMatch = /^([\d,]+)\s+contribution/i.exec(text)
    const count = countMatch ? Number(countMatch[1].replace(/,/g, "")) : 0
    tooltipCounts.set(targetId, Number.isFinite(count) ? count : 0)
  }

  const dayMap = new Map<string, ContributionDay>()

  for (const match of html.matchAll(/<td\b([^>]*)>/gi)) {
    const attrs = match[1]
    const className = getAttributeValue(attrs, "class") ?? ""
    if (!className.includes("ContributionCalendar-day")) continue

    const date = getAttributeValue(attrs, "data-date")
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue

    const id = getAttributeValue(attrs, "id")
    const rawLevel = Number(getAttributeValue(attrs, "data-level") ?? 0)
    const level = clampContributionLevel(rawLevel)
    const count = id ? (tooltipCounts.get(id) ?? 0) : 0

    dayMap.set(date, { date, count, level })
  }

  if (dayMap.size === 0) {
    throw new Error("No GitHub contribution cells found in response")
  }

  const headingMatch =
    /<h2[^>]*id=["']js-contribution-activity-description["'][^>]*>([\s\S]*?)<\/h2>/i.exec(
      html,
    )
  const headingText = headingMatch?.[1]?.replace(/\s+/g, " ").trim() ?? ""
  const totalMatch = /([\d,]+)\s+contributions?\b/i.exec(headingText)
  const parsedTotal = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : undefined

  const fromMatch = /data-from=["'](\d{4}-\d{2}-\d{2})/i.exec(html)
  const toMatch = /data-to=["'](\d{4}-\d{2}-\d{2})/i.exec(html)

  return buildContributionsDataFromDays(Array.from(dayMap.values()), {
    username: options?.username,
    year: options?.year,
    totalContributions:
      parsedTotal !== undefined && Number.isFinite(parsedTotal)
        ? parsedTotal
        : undefined,
    from: fromMatch?.[1],
    to: toMatch?.[1],
    fetchedAt: options?.fetchedAt,
  })
}
