import { useCallback, useState } from "react"

import AcademicDetailsModal from "../components/AcademicDetailsModal"

import ArrowIcon from "../components/ArrowIcon"

import GitHubContributions from "../components/GitHubContributions"

import ScrollFade from "../components/ScrollFade"

import {
  eyebrowText,
  sectionHeadingTitle,
  sectionShell,
  textLink,
} from "../styles/ui"

export default function About() {
  const [academicDetailsOpen, setAcademicDetailsOpen] = useState(false)

  const closeAcademicDetails = useCallback(
    () => setAcademicDetailsOpen(false),

    [],
  )

  return (
    <ScrollFade as="section" className={sectionShell} id="about">
      <div>
        <p className={eyebrowText}>05 · About me</p>
        <h2 className={sectionHeadingTitle}>
          Precision in every line,
          <br />
          test case, and flight chart.
        </h2>
      </div>
      <div className="mt-[60px] grid grid-cols-[1.1fr_0.9fr] gap-[100px] max-tablet:gap-[50px] max-mobile:mt-[40px] max-mobile:block">
        <div>
          <p className="max-w-[650px] font-serif text-[1.55rem] leading-[1.5] text-ink">
            I’m an autistic QA engineer and developer with a dual passion:
            protecting product reliability and conquering the skies.
          </p>
          <p className="max-w-[650px] text-muted">
            I approach software engineering with the same discipline aviation
            demands: rigorous validation, systematic problem-solving, and
            preparation for unexpected conditions. My experience spans automated
            testing, full-stack development, system architecture, performance
            optimization, and production operations. From engineering
            resource-efficient desktop applications to maintaining production
            web platforms, I build systems with reliability in mind.
          </p>
          <p className="max-w-[650px] text-muted">
            Beyond software engineering, I aspire to pursue commercial aviation,
            bringing the same commitment to precision from the codebase to the
            cockpit.
          </p>
          <a href="#contact" className={textLink}>
            Get to know me <ArrowIcon />
          </a>
        </div>
        <aside className="relative max-mobile:mt-[55px]">
          <div className="relative mb-[18px] flex -rotate-1 flex-col overflow-hidden rounded-[22px] bg-sage-soft p-[28px] text-sage-dark">
            <img
              src="/gcccs-logo.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-[22px] -bottom-[26px] h-[185px] w-[185px] rounded-full object-cover opacity-[0.12] mix-blend-multiply grayscale select-none"
            />
            <span className="relative z-[1] mb-[10px] text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
              Academic background
            </span>
            <strong className="relative z-[1] font-serif text-[1.3rem] leading-[1.4]">
              Bachelor of Science in Computer Science
            </strong>
            <span className="relative z-[1] mt-[8px] text-[0.92rem] text-sage-dark/90">
              Gordon College · 2023—2027
            </span>
            <span className="relative z-[1] mt-[4px] text-[0.8rem] text-sage-dark/80">
              Expected graduation: June 2027
            </span>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-expanded={academicDetailsOpen}
              className="relative z-[1] mt-[14px] inline-flex w-fit cursor-pointer items-center gap-[7px] rounded-full border border-[rgba(82,101,64,0.22)] bg-[rgba(255,253,248,0.74)] px-[13px] py-[7px] text-[0.76rem] font-semibold text-sage-dark transition-[transform,background,box-shadow] duration-180 ease-out hover:-translate-y-[1px] hover:bg-paper hover:shadow-[0_8px_18px_rgba(41,41,37,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine"
              onClick={() => setAcademicDetailsOpen(true)}
            >
              More details <ArrowIcon />
            </button>
          </div>
          <div className="mb-[18px] ml-[28px] flex rotate-1 flex-col rounded-[22px] bg-wine-soft p-[28px] text-wine max-mobile:ml-0">
            <span className="mb-[10px] text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
              Engineering philosophy
            </span>
            <strong className="font-serif text-[1.3rem] leading-[1.4]">
              Reliability by design, quality through validation, and precision
              under pressure.
            </strong>
          </div>
          <div className="mt-[32px] grid grid-cols-2 gap-[12px]">
            <div className="flex flex-col border-t border-line pt-[12px]">
              <strong className="font-serif text-[1.6rem] text-wine">
                390+
              </strong>
              <span className="text-[0.72rem] text-muted">
                Automated tests developed
              </span>
            </div>
            <div className="flex flex-col border-t border-line pt-[12px]">
              <strong className="font-serif text-[1.6rem] text-wine">
                140+
              </strong>
              <span className="text-[0.72rem] text-muted">
                Live productions supported
              </span>
            </div>
          </div>
        </aside>
      </div>
      <GitHubContributions />
      <AcademicDetailsModal
        open={academicDetailsOpen}
        onClose={closeAcademicDetails}
      />
    </ScrollFade>
  )
}
