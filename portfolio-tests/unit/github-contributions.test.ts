import { describe, expect, it } from "vitest"

import { githubContributionsFallback } from "../../portfolio-frontend/src/data/github-contributions-fallback"
import {
  buildContributionsDataFromDays,
  buildGitHubContributionsUrl,
  formatContributionDate,
  getAvailableContributionYears,
  parseContributionYearParam,
  parseGitHubContributionsHtml,
} from "../../portfolio-frontend/src/lib/github-contributions"

const SAMPLE_HTML = `
<div class="js-yearly-contributions">
  <h2 id="js-contribution-activity-description">
    1,240
    contributions
    in 2026
  </h2>
  <div class="js-calendar-graph" data-from="2026-01-01 00:00:00 UTC" data-to="2026-01-04 23:59:59 UTC">
    <table>
      <tbody>
        <tr>
          <td id="day-2" data-date="2026-01-02" data-level="2" class="ContributionCalendar-day"></td>
          <td id="day-1" data-date="2026-01-01" data-level="1" class="ContributionCalendar-day"></td>
          <td id="day-4" data-date="2026-01-04" data-level="4" class="ContributionCalendar-day"></td>
          <td id="day-3" data-date="2026-01-03" data-level="0" class="ContributionCalendar-day"></td>
        </tr>
      </tbody>
    </table>
    <tool-tip for="day-1">1 contribution on January 1st.</tool-tip>
    <tool-tip for="day-2">12 contributions on January 2nd.</tool-tip>
    <tool-tip for="day-3">No contributions on January 3rd.</tool-tip>
    <tool-tip for="day-4">1,227 contributions on January 4th.</tool-tip>
  </div>
</div>
`

describe("github-contributions parser and helpers", () => {
  it("parses GitHub HTML cells, tooltips, total count, streaks, and Sunday-Saturday weeks", () => {
    const parsed = parseGitHubContributionsHtml(SAMPLE_HTML, {
      username: "adriaanamd",
      year: 2026,
      fetchedAt: "2026-12-03T00:00:00.000Z",
    })

    expect(parsed.username).toBe("adriaanamd")
    expect(parsed.year).toBe(2026)
    expect(parsed.totalContributions).toBe(1240)
    expect(parsed.from).toBe("2026-01-01")
    expect(parsed.to).toBe("2026-01-04")
    expect(parsed.activeDays).toBe(3)
    expect(parsed.longestStreak).toBe(2)
    expect(parsed.currentStreak).toBe(1)
    expect(parsed.fetchedAt).toBe("2026-12-03T00:00:00.000Z")

    // 2026-01-01 is Thursday (index 4), 2026-01-04 is Sunday (starts week 1 at index 0)
    expect(parsed.weeks).toHaveLength(2)
    expect(parsed.weeks[0].days.slice(0, 4)).toEqual([null, null, null, null])
    expect(parsed.weeks[0].days[4]).toEqual({
      date: "2026-01-01",
      count: 1,
      level: 1,
    })
    expect(parsed.weeks[0].days[5]).toEqual({
      date: "2026-01-02",
      count: 12,
      level: 2,
    })
    expect(parsed.weeks[0].days[6]).toEqual({
      date: "2026-01-03",
      count: 0,
      level: 0,
    })
    expect(parsed.weeks[1].days[0]).toEqual({
      date: "2026-01-04",
      count: 1227,
      level: 4,
    })
    expect(parsed.months).toEqual([{ label: "Jan", weekIndex: 0 }])
  })

  it("handles trailing zero-contribution day on rolling 'last' year currentStreak", () => {
    const data = buildContributionsDataFromDays(
      [
        { date: "2026-12-01", count: 3, level: 1 },
        { date: "2026-12-02", count: 5, level: 2 },
        { date: "2026-12-03", count: 0, level: 0 },
      ],
      { year: "last", fetchedAt: "2026-12-03T00:00:00.000Z" },
    )

    expect(data.currentStreak).toBe(2)
    expect(data.longestStreak).toBe(2)
    expect(data.activeDays).toBe(2)
    expect(data.totalContributions).toBe(8)
  })

  it("throws when contribution HTML contains no calendar cells", () => {
    expect(() => parseGitHubContributionsHtml("<div>empty</div>")).toThrow(
      /No GitHub contribution cells found/i,
    )
  })

  it("validates year query params and builds expected GitHub URLs", () => {
    expect(parseContributionYearParam(null, 2026)).toBe("last")
    expect(parseContributionYearParam("", 2026)).toBe("last")
    expect(parseContributionYearParam("last", 2026)).toBe("last")
    expect(parseContributionYearParam("2026", 2026)).toBe(2026)
    expect(parseContributionYearParam("2023", 2026)).toBe(2023)
    expect(parseContributionYearParam("2021", 2026)).toBeNull()
    expect(parseContributionYearParam("2027", 2026)).toBeNull()
    expect(parseContributionYearParam("abc", 2026)).toBeNull()

    expect(getAvailableContributionYears(2026)).toEqual([
      "last",
      2026,
      2025,
      2024,
      2023,
    ])

    expect(buildGitHubContributionsUrl("adriaanamd", "last")).toBe(
      "https://github.com/users/adriaanamd/contributions",
    )
    expect(buildGitHubContributionsUrl("adriaanamd", 2025)).toBe(
      "https://github.com/users/adriaanamd/contributions?from=2025-01-01&to=2025-12-31",
    )
    expect(formatContributionDate("2025-12-07")).toBe("Sun, Dec 7, 2025")
  })

  it("provides a valid pre-populated fallback snapshot for adriaanamd", () => {
    expect(githubContributionsFallback.username).toBe("adriaanamd")
    expect(githubContributionsFallback.totalContributions).toBeGreaterThan(0)
    expect(githubContributionsFallback.weeks.length).toBeGreaterThanOrEqual(52)
  })
})
