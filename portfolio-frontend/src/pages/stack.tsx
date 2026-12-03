import { type ReactNode, useState } from "react"

import ScrollFade from "../components/ScrollFade"
import { stack, type StackGlyph, type StackItem } from "../data/stack/stack"
import {
  accentPillMap,
  eyebrowText,
  glassSurface,
  sectionHeadingTitle,
  sectionShell,
  splitHeading,
} from "../styles/ui"

const glyphPaths: Record<StackGlyph, ReactNode> = {
  api: (
    <>
      <path d="M7.5 6 3.5 10l4 4" />
      <path d="M12.5 6l4 4-4 4" />
      <path d="M10.8 5.5 9.2 14.5" />
    </>
  ),
  automation: (
    <>
      <circle cx="10" cy="10" r="6.5" />
      <path d="m8.5 7.5 4 2.5-4 2.5V7.5Z" />
    </>
  ),
  catch2: (
    <>
      <path d="M6.5 4.5H4.5v11h2" />
      <path d="M13.5 4.5h2v11h-2" />
      <path d="m7.5 10.2 1.8 1.8 3.4-3.8" />
    </>
  ),
  cicd: (
    <>
      <circle cx="5" cy="10" r="2" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="15" cy="14" r="2" />
      <path d="M7 10h3c1.2 0 1.5-4 3-4" />
      <path d="M10 10c1.5 0 1.5 4 3 4" />
    </>
  ),
  ndi: (
    <>
      <rect x="3" y="5" width="14" height="10" rx="2" />
      <path d="M6.5 12.5V7.5l3 5V7.5" />
      <path d="M12.5 7.5v5" />
    </>
  ),
  reaper: (
    <>
      <path d="M4 11.5v-3" />
      <path d="M7 14V6" />
      <path d="M10 16V4" />
      <path d="M13 13.5v-7" />
      <path d="M16 11.5v-3" />
    </>
  ),
  regression: (
    <>
      <path d="M10 3.2 15.5 5.4v4.3c0 3.4-2.3 6.2-5.5 7.1-3.2-.9-5.5-3.7-5.5-7.1V5.4L10 3.2Z" />
      <path d="m7.6 10 1.7 1.7 3.2-3.4" />
    </>
  ),
  tdd: (
    <>
      <path d="M15.5 8.5A5.8 5.8 0 0 0 5.4 6.4" />
      <path d="M4.5 4.5v2.6h2.6" />
      <path d="M4.5 11.5a5.8 5.8 0 0 0 10.1 2.1" />
      <path d="M15.5 15.5v-2.6h-2.6" />
    </>
  ),
}

function StackIcon({ item }: { item: StackItem }) {
  const [hasError, setHasError] = useState(false)

  return (
    <span
      className="flex h-[28px] w-[28px] shrink-0 basis-[28px] items-center justify-center overflow-hidden rounded-[8px] text-sage-dark"
      style={{
        backgroundColor: item.iconBackground ?? "rgba(229, 234, 220, 0.85)",
      }}
    >
      {item.glyph ? (
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="h-[17px] w-[17px]"
        >
          {glyphPaths[item.glyph]}
        </svg>
      ) : hasError ? (
        <span
          className="text-[0.6rem] font-bold tracking-[-0.04em] text-sage-dark uppercase"
          aria-hidden="true"
        >
          {item.name.slice(0, 2)}
        </span>
      ) : (
        <img
          src={item.icon}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="h-[17px] w-[17px] object-contain"
          onError={() => setHasError(true)}
        />
      )}
    </span>
  )
}

export default function Stack() {
  const itemCount = stack.reduce(
    (total, discipline) =>
      total +
      discipline.subgroups.reduce(
        (subgroupTotal, subgroup) => subgroupTotal + subgroup.items.length,
        0,
      ),
    0,
  )

  return (
    <ScrollFade as="section" className={`${sectionShell} relative`} id="stack">
      <div
        className="pointer-events-none absolute top-[90px] -left-[260px] -z-[1] h-[440px] w-[440px] rounded-full bg-sage-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[270px] bottom-[110px] -z-[1] h-[390px] w-[390px] rounded-full bg-wine-soft opacity-[0.48] blur-[5px]"
        aria-hidden="true"
      />

      <div className={`${splitHeading} mx-auto max-w-[1144px]`}>
        <div>
          <p className={eyebrowText}>03 · Tech stack</p>
          <h2 className={sectionHeadingTitle}>
            Technical{" "}
            <em className="font-semibold text-sage-dark">expertise</em>
          </h2>
          <p className="mt-[14px] mb-0 max-w-[540px] text-[1rem] leading-[1.6] text-muted">
            Technologies and practices behind the systems I build, test, and
            maintain.
          </p>
        </div>
        <p className="m-0 mb-[8px] max-w-[240px] text-right text-[0.82rem] leading-[1.5] text-muted max-mobile:m-0 max-mobile:max-w-[280px] max-mobile:text-left">
          <strong className="font-serif text-[1.2rem] text-wine">
            {itemCount}
          </strong>{" "}
          tools & practices across{" "}
          <strong className="font-serif text-[1.2rem] text-wine">
            {stack.length}
          </strong>{" "}
          disciplines.
        </p>
      </div>

      <div
        className={`${glassSurface} mx-auto mt-[48px] max-w-[1144px] rounded-[24px] p-[34px] max-mobile:mt-[36px] max-mobile:p-[20px]`}
      >
        {stack.map((discipline, index) => (
          <article
            key={discipline.id}
            aria-labelledby={`stack-${discipline.id}`}
            className={
              index > 0
                ? "mt-[30px] border-t border-line pt-[30px] max-mobile:mt-[24px] max-mobile:pt-[24px]"
                : undefined
            }
          >
            <div className="mb-[16px] flex flex-wrap items-center justify-between gap-[10px]">
              <div className="flex items-baseline gap-[12px]">
                <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-sage-dark tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3
                  id={`stack-${discipline.id}`}
                  className="m-0 font-serif text-[1.42rem] leading-[1.2] font-semibold text-wine max-mobile:text-[1.22rem]"
                >
                  {discipline.title}
                </h3>
              </div>
              {discipline.badge ? (
                <span
                  className={`rounded-full px-[12px] py-[4px] text-[0.74rem] font-semibold tracking-[0.04em] ${accentPillMap.sage}`}
                >
                  {discipline.badge}
                </span>
              ) : null}
            </div>

            {discipline.subgroups.map((subgroup, subgroupIndex) => (
              <div
                key={subgroup.label ?? `${discipline.id}-items`}
                className={subgroupIndex > 0 ? "mt-[20px]" : undefined}
              >
                {subgroup.label ? (
                  <h4 className="m-0 mb-[11px] font-sans text-[0.76rem] font-semibold tracking-[0.08em] text-muted uppercase">
                    {subgroup.label}
                  </h4>
                ) : null}
                <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
                  {subgroup.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-[10px] rounded-[12px] border border-[rgba(70,62,49,0.13)] bg-[rgba(255,253,248,0.88)] py-[7px] pr-[14px] pl-[8px] text-[0.86rem] leading-[1.3] font-medium text-ink shadow-[0_1px_2px_rgba(41,41,37,0.03)] transition-[background,border-color,transform,box-shadow] duration-180 ease-out hover:-translate-y-px hover:border-[rgba(122,38,56,0.28)] hover:bg-paper hover:shadow-[0_6px_16px_rgba(74,51,41,0.08)]"
                    >
                      <StackIcon item={item} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>
    </ScrollFade>
  )
}
