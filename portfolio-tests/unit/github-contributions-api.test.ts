import { beforeEach, describe, expect, it, vi } from "vitest"

import {
  clearGitHubContributionsCache,
  handleGitHubContributionsRequest,
} from "../../portfolio-frontend/src/lib/github-contributions-server"

const MOCK_CONTRIBUTIONS_HTML = `
<div class="js-yearly-contributions">
  <h2 id="js-contribution-activity-description">15 contributions in 2026</h2>
  <div data-from="2026-01-01 00:00:00 UTC" data-to="2026-01-02 23:59:59 UTC">
    <table>
      <tbody>
        <tr>
          <td id="c-1" data-date="2026-01-01" data-level="1" class="ContributionCalendar-day"></td>
          <td id="c-2" data-date="2026-01-02" data-level="3" class="ContributionCalendar-day"></td>
        </tr>
      </tbody>
    </table>
    <tool-tip for="c-1">3 contributions on January 1st.</tool-tip>
    <tool-tip for="c-2">12 contributions on January 2nd.</tool-tip>
  </div>
</div>
`

describe("handleGitHubContributionsRequest", () => {
  beforeEach(() => {
    clearGitHubContributionsCache()
  })

  it("fetches, parses, caches, and returns JSON with cache headers", async () => {
    let clock = Date.UTC(2026, 11, 3, 12, 0, 0)
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(MOCK_CONTRIBUTIONS_HTML, {
        status: 200,
        headers: { "Content-Type": "text/html" },
      }),
    )

    const first = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions?year=2026"),
      { fetchImpl: fetchMock, now: () => clock },
    )

    expect(first.status).toBe(200)
    expect(first.headers.get("X-GitHub-Cache")).toBe("miss")
    expect(first.headers.get("Cache-Control")).toContain("s-maxage=86400")
    const firstJson = await first.json()
    expect(firstJson.totalContributions).toBe(15)
    expect(firstJson.year).toBe(2026)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      "https://github.com/users/adriaanamd/contributions?from=2026-01-01&to=2026-12-31",
      expect.any(Object),
    )

    clock += 60_000
    const second = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions?year=2026"),
      { fetchImpl: fetchMock, now: () => clock },
    )

    expect(second.status).toBe(200)
    expect(second.headers.get("X-GitHub-Cache")).toBe("hit")
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it("rejects invalid year query parameters with 400", async () => {
    const fetchMock = vi.fn<typeof fetch>()
    const res = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions?year=1999"),
      { fetchImpl: fetchMock, now: () => Date.UTC(2026, 11, 3) },
    )

    expect(res.status).toBe(400)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("returns 502 when upstream fails with no cache, or serves stale cache if available", async () => {
    let clock = Date.UTC(2026, 11, 3, 12, 0, 0)
    const failingFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("Upstream error", { status: 503 }))

    const uncachedFailure = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions"),
      { fetchImpl: failingFetch, now: () => clock },
    )
    expect(uncachedFailure.status).toBe(502)

    const okFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response(MOCK_CONTRIBUTIONS_HTML, { status: 200 }))

    const warmed = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions"),
      { fetchImpl: okFetch, now: () => clock },
    )
    expect(warmed.status).toBe(200)

    clock += 20 * 60 * 1000
    const staleResponse = await handleGitHubContributionsRequest(
      new Request("https://example.com/api/github-contributions"),
      { fetchImpl: failingFetch, now: () => clock },
    )
    expect(staleResponse.status).toBe(200)
    expect(staleResponse.headers.get("X-GitHub-Cache")).toBe("stale")
  })
})
