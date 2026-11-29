import { Link, useLocation } from "@tanstack/react-router"

import ArrowIcon from "../components/ArrowIcon"
import SiteHeader from "../components/SiteHeader"
import {
  accentPillMap,
  buttonPrimary,
  buttonSecondary,
  eyebrowText,
  glassSurface,
  sectionContainer,
} from "../styles/ui"

type NotFoundProps = {
  data?: unknown
  isNotFound?: boolean
  requestedPath?: string
}

const recoveryDestinations = [
  {
    code: "01",
    label: "Portfolio home",
    detail: "Overview, availability, and field notes",
    to: "/" as const,
  },
  {
    code: "02",
    label: "Featured work",
    detail: "Six primary QA & engineering case studies",
    to: "/" as const,
    hash: "work",
  },
  {
    code: "03",
    label: "Project archive",
    detail: "Additional builds, QA engagements, and research",
    to: "/" as const,
    search: { page: "archive" },
  },
]

export function NotFound({ requestedPath }: NotFoundProps = {}) {
  const locationPathname = useLocation({
    select: (location) => location.pathname,
  })
  const pathname = requestedPath ?? locationPathname

  return (
    <div className="relative min-h-screen overflow-hidden bg-cream bg-[radial-gradient(circle_at_10%_18%,rgba(124,146,101,0.14),transparent_28%),radial-gradient(circle_at_90%_72%,rgba(122,38,56,0.11),transparent_28%)]">
      <SiteHeader archive />

      <div
        className="pointer-events-none absolute top-[120px] -left-[260px] -z-[1] h-[440px] w-[440px] rounded-full bg-sage-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[260px] bottom-[80px] -z-[1] h-[400px] w-[400px] rounded-full bg-wine-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />

      <main
        className={`${sectionContainer} flex min-h-screen items-center pt-[132px] pb-[84px] max-mobile:pt-[108px] max-mobile:pb-[64px]`}
        aria-labelledby="not-found-title"
      >
        <section className="grid w-full grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] items-center gap-[52px] max-tablet:grid-cols-1 max-tablet:gap-[36px]">
          <div className="min-w-0">
            <div className="mb-[20px] flex flex-wrap items-center gap-[12px]">
              <span
                className={`rounded-full px-[13px] py-[6px] text-[0.7rem] font-bold tracking-[0.14em] uppercase ${accentPillMap.wine}`}
              >
                Status 404
              </span>
              <p className={`${eyebrowText} !mb-0`}>
                Flight log · Route not found
              </p>
            </div>

            <h1
              id="not-found-title"
              className="m-0 max-w-[680px] text-[clamp(3.1rem,6vw,5.4rem)] leading-[1.03] tracking-[-0.045em] text-wine max-mobile:text-[clamp(2.4rem,11vw,3.4rem)] max-mobile:break-words"
            >
              Off the flight{" "}
              <em className="font-semibold text-sage-dark">chart.</em>
            </h1>

            <p className="mt-[24px] mb-[32px] max-w-[560px] text-[1.04rem] leading-[1.7] text-muted max-mobile:mt-[18px] max-mobile:mb-[26px] max-mobile:text-[0.96rem]">
              The coordinates{" "}
              <code className="rounded-[8px] border border-line bg-paper px-[8px] py-[3px] font-mono text-[0.88em] text-wine">
                {pathname}
              </code>{" "}
              do not match any published page in Adriaan’s Journal. The route
              may have been moved, mistyped, or retired from the logbook.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] max-mobile:flex-col max-mobile:items-stretch">
              <Link to="/" className={`${buttonPrimary} max-mobile:w-full`}>
                Back to portfolio <ArrowIcon />
              </Link>
              <Link
                to="/"
                search={{ page: "archive" }}
                className={`${buttonSecondary} max-mobile:w-full`}
              >
                View project archive
              </Link>
            </div>
          </div>

          <aside
            className="relative mx-auto w-full max-w-[440px]"
            aria-label="Route diagnostics and recovery destinations"
          >
            <div
              className="absolute inset-[8px_-6px_-8px_6px] z-0 -rotate-2 rounded-[28px] border border-[rgba(124,146,101,0.22)] bg-[linear-gradient(145deg,rgba(229,234,220,0.72),rgba(241,229,210,0.56))]"
              aria-hidden="true"
            />
            <div
              className={`${glassSurface} relative z-[1] rounded-[26px] p-[26px] max-mobile:p-[20px]`}
            >
              <div className="flex items-center justify-between gap-[12px] border-b border-line pb-[14px] text-[0.66rem] font-semibold tracking-[0.14em] text-muted uppercase">
                <span>Field note / 404</span>
                <span className="rounded-full bg-sage-soft px-[10px] py-[4px] text-sage-dark">
                  Unmatched route
                </span>
              </div>

              <dl className="m-0 mt-[18px] flex flex-col gap-[12px] rounded-[18px] border border-line bg-[rgba(251,248,241,0.82)] px-[16px] py-[14px]">
                <div className="flex items-center justify-between gap-[12px]">
                  <dt className="text-[0.68rem] font-bold tracking-[0.13em] text-muted uppercase">
                    Response code
                  </dt>
                  <dd className="m-0 font-serif text-[1.05rem] font-bold text-wine tabular-nums">
                    404 · Not Found
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-[12px] border-t border-line pt-[10px]">
                  <dt className="text-[0.68rem] font-bold tracking-[0.13em] text-muted uppercase">
                    Requested path
                  </dt>
                  <dd className="m-0 truncate font-mono text-[0.78rem] text-ink">
                    {pathname}
                  </dd>
                </div>
              </dl>

              <div className="mt-[20px]">
                <p className="m-0 mb-[10px] text-[0.68rem] font-bold tracking-[0.14em] text-sage-dark uppercase">
                  Verified destinations
                </p>
                <ul className="m-0 flex list-none flex-col gap-[8px] p-0">
                  {recoveryDestinations.map((destination) => (
                    <li key={destination.code}>
                      <Link
                        to={destination.to}
                        hash={destination.hash}
                        search={destination.search}
                        className="group flex items-center justify-between gap-[12px] rounded-[14px] border border-line bg-[rgba(255,253,248,0.74)] px-[14px] py-[10px] transition-[border-color,background,transform] duration-180 ease-out hover:-translate-y-px hover:border-[rgba(122,38,56,0.28)] hover:bg-paper"
                      >
                        <span className="flex min-w-0 items-center gap-[12px]">
                          <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-wine-soft text-[0.68rem] font-bold text-wine tabular-nums">
                            {destination.code}
                          </span>
                          <span className="flex min-w-0 flex-col">
                            <span className="text-[0.86rem] font-semibold text-ink group-hover:text-wine">
                              {destination.label}
                            </span>
                            <span className="truncate text-[0.74rem] text-muted">
                              {destination.detail}
                            </span>
                          </span>
                        </span>
                        <span className="shrink-0 text-wine" aria-hidden="true">
                          <ArrowIcon />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
  )
}

export default NotFound
