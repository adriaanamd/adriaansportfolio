import ArrowIcon from "../components/ArrowIcon"
import ScrollFade from "../components/ScrollFade"
import {
  eyebrowText,
  sectionHeadingTitle,
  sectionShell,
  textLink,
} from "../styles/ui"

export default function About() {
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
            I merge aviation’s checklist rigor with software quality
            engineering. Whether I’m designing an automated regression suite,
            logging a reproducible bug report, or reading a flight chart, the
            same discipline applies: understand the system, respect the details,
            and prepare for edge cases.
          </p>
          <p className="max-w-[650px] text-muted">
            I’m currently pursuing a BS in Computer Science at Gordon College
            while laying the groundwork for my commercial pilot license.
          </p>
          <a href="#contact" className={textLink}>
            Get to know me <ArrowIcon />
          </a>
        </div>
        <aside className="relative max-mobile:mt-[55px]">
          <div className="mb-[18px] flex -rotate-1 flex-col rounded-[22px] bg-sage-soft p-[28px] text-sage-dark">
            <span className="mb-[10px] text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
              Primary objective
            </span>
            <strong className="font-serif text-[1.3rem] leading-[1.4]">
              Securing a Junior QA / SDET position (Full-time or OJT) to build
              reliable automated tests.
            </strong>
          </div>
          <div className="mb-[18px] ml-[28px] flex rotate-1 flex-col rounded-[22px] bg-wine-soft p-[28px] text-wine max-mobile:ml-0">
            <span className="mb-[10px] text-[0.68rem] font-semibold tracking-[0.14em] uppercase">
              What I bring
            </span>
            <strong className="font-serif text-[1.3rem] leading-[1.4]">
              Pattern recognition, methodical edge-case analysis, and a
              dependable test automation mindset.
            </strong>
          </div>
          <div className="mt-[32px] grid grid-cols-2 gap-[12px]">
            <div className="flex flex-col border-t border-line pt-[12px]">
              <strong className="font-serif text-[1.6rem] text-wine">
                2023—Now
              </strong>
              <span className="text-[0.72rem] text-muted">
                BS Computer Science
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
    </ScrollFade>
  )
}
