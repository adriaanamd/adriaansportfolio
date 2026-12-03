import {
  buildGitHubContributionsUrl,
  GITHUB_USERNAME,
  parseContributionYearParam,
  parseGitHubContributionsHtml,
  type ContributionYearOption,
  type GitHubContributionsData,
} from "./github-contributions"

const CACHE_TTL_MS = 15 * 60 * 1000
const UPSTREAM_TIMEOUT_MS = 8000

interface CacheEntry {
  data: GitHubContributionsData
  expiresAt: number
}

export interface GitHubServerDependencies {
  fetchImpl?: typeof fetch
  now?: () => number
}

const contributionsCache = new Map<string, CacheEntry>()

export function clearGitHubContributionsCache(): void {
  contributionsCache.clear()
}

function getCacheKey(username: string, year: ContributionYearOption): string {
  return `${username}:${String(year)}`
}

function jsonResponse(
  body: unknown,
  status: number,
  headers?: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...headers,
    },
  })
}

function createTimeoutSignal(timeoutMs: number): AbortSignal | undefined {
  if (
    typeof AbortSignal !== "undefined" &&
    typeof AbortSignal.timeout === "function"
  ) {
    return AbortSignal.timeout(timeoutMs)
  }
  return undefined
}

export async function fetchGitHubContributions(
  year: ContributionYearOption,
  deps?: GitHubServerDependencies,
): Promise<{
  data: GitHubContributionsData
  cacheStatus: "hit" | "miss" | "stale"
}> {
  const now = deps?.now ?? Date.now
  const fetchImpl = deps?.fetchImpl ?? fetch
  const cacheKey = getCacheKey(GITHUB_USERNAME, year)
  const cached = contributionsCache.get(cacheKey)

  if (cached && cached.expiresAt > now()) {
    return { data: cached.data, cacheStatus: "hit" }
  }

  const upstreamUrl = buildGitHubContributionsUrl(GITHUB_USERNAME, year)

  try {
    const response = await fetchImpl(upstreamUrl, {
      headers: {
        Accept: "text/html",
        "User-Agent": "adriaans-portfolio",
      },
      signal: createTimeoutSignal(UPSTREAM_TIMEOUT_MS),
    })

    if (!response.ok) {
      throw new Error(`GitHub responded with status ${response.status}`)
    }

    const html = await response.text()
    const fetchedAt = new Date(now()).toISOString()
    const data = parseGitHubContributionsHtml(html, {
      username: GITHUB_USERNAME,
      year,
      fetchedAt,
    })

    contributionsCache.set(cacheKey, {
      data,
      expiresAt: now() + CACHE_TTL_MS,
    })

    return { data, cacheStatus: "miss" }
  } catch (error) {
    if (cached) {
      return { data: cached.data, cacheStatus: "stale" }
    }
    throw error
  }
}

export async function handleGitHubContributionsRequest(
  request: Request,
  deps?: GitHubServerDependencies,
): Promise<Response> {
  const now = deps?.now ?? Date.now
  const requestUrl = new URL(request.url)
  const currentYear = new Date(now()).getUTCFullYear()
  const year = parseContributionYearParam(
    requestUrl.searchParams.get("year"),
    currentYear,
  )

  if (year === null) {
    return jsonResponse({ error: "Invalid year parameter" }, 400, {
      "Cache-Control": "no-store",
    })
  }

  try {
    const { data, cacheStatus } = await fetchGitHubContributions(year, deps)
    return jsonResponse(data, 200, {
      "Cache-Control":
        "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800",
      "X-GitHub-Cache": cacheStatus,
    })
  } catch {
    return jsonResponse(
      { error: "Unable to fetch GitHub contributions" },
      502,
      { "Cache-Control": "no-store" },
    )
  }
}
