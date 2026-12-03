import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, describe, expect, it, vi } from "vitest"

import GitHubContributions from "../../portfolio-frontend/src/components/GitHubContributions"
import { buildContributionsDataFromDays } from "../../portfolio-frontend/src/lib/github-contributions"
import About from "../../portfolio-frontend/src/pages/about"

const LIVE_LAST_YEAR = buildContributionsDataFromDays(
  [
    { date: "2026-11-29", count: 0, level: 0 },
    { date: "2026-11-30", count: 2, level: 1 },
    { date: "2026-12-01", count: 8, level: 2 },
    { date: "2026-12-02", count: 14, level: 3 },
    { date: "2026-12-03", count: 25, level: 4 },
  ],
  {
    username: "adriaanamd",
    year: "last",
    totalContributions: 49,
    fetchedAt: "2026-12-03T12:00:00.000Z",
  },
)

const LIVE_2025 = buildContributionsDataFromDays(
  [
    { date: "2025-01-01", count: 5, level: 2 },
    { date: "2025-01-02", count: 10, level: 3 },
  ],
  {
    username: "adriaanamd",
    year: 2025,
    totalContributions: 15,
    fetchedAt: "2026-12-03T12:00:00.000Z",
  },
)

describe("GitHubContributions", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it("renders live contribution squares, updates inspection readout, and switches years", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn<typeof fetch>().mockImplementation(async (url) => {
      const target = String(url)
      if (target.includes("year=2025")) {
        return new Response(JSON.stringify(LIVE_2025), { status: 200 })
      }
      return new Response(JSON.stringify(LIVE_LAST_YEAR), { status: 200 })
    })
    vi.stubGlobal("fetch", fetchMock)

    render(<GitHubContributions />)

    expect(await screen.findByText(/Live from GitHub/i)).toBeInTheDocument()
    expect(screen.getByText(/49 contributions/i)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /@adriaanamd/i })).toHaveAttribute(
      "href",
      "https://github.com/adriaanamd",
    )

    const dec1Square = screen.getByRole("button", {
      name: /8 contributions on Tue, Dec 1, 2026/i,
    })
    expect(dec1Square).toHaveAttribute("data-level", "2")

    await user.click(dec1Square)
    expect(
      screen.getByText("8 contributions on Tue, Dec 1, 2026"),
    ).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "2025" }))

    await waitFor(() => {
      expect(screen.getByText(/15 contributions/i)).toBeInTheDocument()
    })
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/github-contributions?year=2025",
      expect.any(Object),
    )
    expect(
      screen.getByRole("button", {
        name: /10 contributions on Thu, Jan 2, 2025/i,
      }),
    ).toHaveAttribute("data-level", "3")
  })

  it("falls back to the cached snapshot on fetch failure and supports retrying", async () => {
    const user = userEvent.setup()
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce(
        new Response(JSON.stringify(LIVE_LAST_YEAR), { status: 200 }),
      )
    vi.stubGlobal("fetch", fetchMock)

    render(<GitHubContributions initialData={LIVE_LAST_YEAR} />)

    expect(await screen.findByText(/Cached snapshot/i)).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: /Retry/i }))

    expect(await screen.findByText(/Live from GitHub/i)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it("renders the GitHub contributions calendar inside the About section", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn<typeof fetch>()
        .mockResolvedValue(
          new Response(JSON.stringify(LIVE_LAST_YEAR), { status: 200 }),
        ),
    )

    render(<About />)

    expect(
      screen.getByRole("region", {
        name: /GitHub contributions calendar for adriaanamd/i,
      }),
    ).toBeInTheDocument()
    expect(await screen.findByText(/Live from GitHub/i)).toBeInTheDocument()
  })
})
