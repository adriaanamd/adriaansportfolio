import type { ProjectAccent } from "../data/projects/types"

export const glassSurface =
  "bg-[rgba(255,253,248,0.76)] border border-[rgba(255,255,255,0.82)] shadow-[0_20px_60px_rgba(71,52,41,0.08)] backdrop-blur-[18px]"

export const eyebrowBase = "m-0 font-semibold tracking-[0.17em] uppercase"

export const eyebrowText = `${eyebrowBase} mb-[18px] text-[0.72rem] text-wine`

export const eyebrowTextSand = `${eyebrowBase} mb-[18px] text-[0.72rem] text-sand`

const buttonShell =
  "inline-flex items-center justify-center rounded-full border font-semibold transition-[transform,box-shadow,background,border-color] duration-180 ease-out hover:-translate-y-[2px]"

const buttonDefaultSize = "gap-[10px] px-[22px] py-[13px] text-[0.9rem]"

const buttonCompactSize = "gap-[8px] px-[18px] py-[10px] text-[0.82rem]"

const buttonPrimarySurface =
  "border-transparent bg-wine text-white shadow-[0_12px_28px_rgba(122,38,56,0.18)]"

const buttonSecondarySurface =
  "border-line bg-[rgba(255,253,248,0.72)] text-wine hover:border-[rgba(122,38,56,0.28)] hover:bg-paper"

export const buttonPrimary = `${buttonShell} ${buttonDefaultSize} ${buttonPrimarySurface}`

export const buttonPrimaryCompact = `${buttonShell} ${buttonCompactSize} ${buttonPrimarySurface}`

export const buttonSecondary = `${buttonShell} ${buttonDefaultSize} ${buttonSecondarySurface}`

export const buttonSecondaryCompact = `${buttonShell} ${buttonCompactSize} ${buttonSecondarySurface}`

export const buttonCream = `${buttonShell} ${buttonDefaultSize} border-transparent bg-cream text-wine`

export const textLink =
  "mt-[12px] inline-flex items-center gap-[8px] text-[0.85rem] font-semibold text-wine"

export const tagList = "flex flex-wrap gap-[7px]"

export const tagPill =
  "rounded-full border border-line bg-[rgba(255,255,255,0.68)] px-[10px] py-[6px] text-[0.68rem] text-muted"

export const sectionContainer =
  "mx-auto max-w-[1200px] px-[28px] max-mobile:px-[20px]"

export const sectionShell = `${sectionContainer} py-[120px] max-mobile:py-[84px]`

const sectionHeadingBase =
  "m-0 text-[clamp(2.8rem,5vw,4.7rem)] tracking-[-0.04em] max-mobile:text-[clamp(2.15rem,9.5vw,2.75rem)] max-mobile:break-words"

export const sectionHeadingTitle = `${sectionHeadingBase} text-wine`

export const sectionHeadingTitleLight = `${sectionHeadingBase} text-white`

export const splitHeading =
  "flex items-end justify-between max-mobile:flex-col max-mobile:items-start max-mobile:gap-[22px]"

export const splitHeadingLead = "m-0 mb-[8px] max-w-[390px] text-muted"

export const statusDot =
  "h-[7px] w-[7px] shrink-0 basis-[7px] rounded-full bg-[#16a34a] shadow-[0_0_0_3px_rgba(22,163,74,0.16)]"

export const liveDemoDot =
  "inline-block h-[6px] w-[6px] rounded-full bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.7)]"

export const browserBar =
  "relative z-[1] flex h-[25px] items-center gap-[5px] bg-[rgba(255,255,255,0.87)] pl-[10px]"

export const browserBarDot =
  "h-[5px] w-[5px] rounded-full bg-[rgba(40,40,36,0.22)]"

export const projectVisualTrigger =
  "group relative block cursor-pointer outline-none"

const projectCaseBadgeBase =
  "pointer-events-none absolute inline-flex translate-y-[6px] items-center gap-[6px] rounded-full border border-[rgba(122,38,56,0.16)] bg-[rgba(255,253,248,0.92)] px-[14px] py-[7px] text-[0.72rem] font-semibold tracking-[0.04em] text-wine opacity-0 shadow-[0_10px_24px_rgba(41,41,37,0.16)] backdrop-blur-[10px] transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-mobile:translate-y-0 max-mobile:opacity-100"

export const projectCaseBadge = `${projectCaseBadgeBase} right-[22px] bottom-[22px]`

export const projectCaseBadgeArchive = `${projectCaseBadgeBase} right-[14px] bottom-[34px]`

export const projectTitleButton =
  "cursor-pointer border-0 bg-transparent p-0 text-left [font:inherit] text-inherit transition-colors duration-180 ease-out hover:text-wine-dark hover:underline hover:decoration-[1.5px] hover:underline-offset-[4px]"

export const caseStudyTrigger =
  "inline-flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-full border border-[rgba(122,38,56,0.16)] bg-wine-soft px-[16px] py-[10px] text-[0.8rem] font-semibold text-wine transition-[background,color,transform] duration-180 ease-out hover:-translate-y-px hover:bg-wine hover:text-white"

export const caseCloseButton =
  "inline-flex cursor-pointer items-center gap-[6px] rounded-full border border-[rgba(122,38,56,0.16)] bg-wine-soft px-[15px] py-[8px] text-[0.78rem] font-semibold text-wine transition-[background,color,border-color] duration-180 ease-out hover:bg-wine hover:text-white"

export const accentGradientMap: Record<ProjectAccent, string> = {
  wine: "bg-[linear-gradient(145deg,#a34d5d,var(--color-wine))]",
  sage: "bg-[linear-gradient(145deg,#a9bc96,var(--color-sage-dark))]",
  sand: "bg-[linear-gradient(145deg,#efd8b5,#b98953)]",
}

export const accentPillMap: Record<ProjectAccent, string> = {
  wine: "bg-wine-soft text-wine",
  sage: "bg-sage-soft text-sage-dark",
  sand: "bg-sand-soft text-[#7c542d]",
}
