import { useState } from "react"

import ScrollFade from "../components/ScrollFade"
import { stack, type StackItem } from "../data/stack/stack"
import {
  eyebrowText,
  glassSurface,
  sectionHeadingTitle,
  sectionShell,
} from "../styles/ui"

function StackIcon({ item }: { item: StackItem }) {
  const [hasError, setHasError] = useState(false)

  return (
    <span
      className="flex h-[30px] w-[30px] shrink-0 basis-[30px] items-center justify-center overflow-hidden rounded-[9px]"
      style={{
        backgroundColor: item.iconBackground ?? "rgba(229, 234, 220, 0.72)",
      }}
    >
      {hasError ? (
        <span
          className="text-[0.58rem] font-bold tracking-[-0.04em] text-sage-dark uppercase"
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
          className="h-[19px] w-[19px] object-contain"
          onError={() => setHasError(true)}
        />
      )}
    </span>
  )
}

export default function Stack() {
  const toolCount = stack.reduce(
    (total, group) => total + group.items.length,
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

      <div className="mx-auto flex max-w-[1144px] items-end justify-between max-mobile:flex-col max-mobile:items-start max-mobile:gap-[20px]">
        <div>
          <p className={eyebrowText}>03 · Tech stack</p>
          <h2 className={sectionHeadingTitle}>
            What I <em className="font-semibold text-sage-dark">work with</em>
          </h2>
        </div>
        <p className="m-0 mb-[8px] max-w-[210px] text-right text-[0.78rem] leading-[1.5] text-muted max-mobile:m-0 max-mobile:max-w-[270px] max-mobile:text-left">
          <strong className="font-serif text-[1.15rem] text-wine">
            {toolCount}
          </strong>{" "}
          tools across{" "}
          <strong className="font-serif text-[1.15rem] text-wine">
            {stack.length}
          </strong>{" "}
          working disciplines.
        </p>
      </div>

      <div className="mx-auto mt-[55px] mb-0 grid max-w-[1144px] grid-cols-12 gap-[18px] max-tablet:grid-cols-6 max-mobile:grid-cols-1">
        {stack.map((group, index) => {
          // Groups with >6 tools span 8/12 desktop columns (4-up items) so Row 2 pairs cleanly with Database and avoids a tall 4-row card.
          const isWideGroup = group.items.length > 6
          const cardSpanClass = isWideGroup
            ? "col-span-8 max-tablet:col-span-3 max-mobile:col-span-full"
            : "col-span-4 max-tablet:col-span-3 max-mobile:col-span-full"
          const itemsGridClass = isWideGroup
            ? "grid grid-cols-4 gap-[9px] max-tablet:grid-cols-2"
            : "grid grid-cols-2 gap-[9px]"

          return (
            <article
              className={`${glassSurface} ${cardSpanClass} min-h-[264px] rounded-[24px] p-[24px] transition-[box-shadow,transform] duration-[220ms] ease-out hover:-translate-y-[4px] hover:shadow-[0_28px_70px_rgba(74,51,41,0.14)] max-mobile:p-[20px]`}
              key={group.group}
            >
              <div className="flex items-start gap-[16px]">
                <span className="pt-[7px] text-[0.66rem] font-semibold tracking-[0.15em] text-sage">
                  0{index + 1}
                </span>
                <h3 className="mt-[4px] mb-[26px] font-sans text-[0.77rem] leading-[1.4] tracking-[0.11em] text-wine uppercase">
                  {group.group}
                </h3>
              </div>
              <div className={itemsGridClass}>
                {group.items.map((item) => (
                  <div
                    className="flex min-h-[48px] min-w-0 items-center gap-[9px] rounded-[14px] border border-[rgba(70,62,49,0.09)] bg-[rgba(255,253,248,0.62)] px-[9px] py-[7px] text-[0.72rem] text-ink transition-[background,border-color] duration-180 ease-out hover:border-[rgba(122,38,56,0.2)] hover:bg-[rgba(255,255,255,0.92)]"
                    key={item.name}
                  >
                    <StackIcon item={item} />
                    <span className="min-w-0 break-words">{item.name}</span>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </ScrollFade>
  )
}
